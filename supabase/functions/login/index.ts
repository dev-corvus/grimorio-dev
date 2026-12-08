import { createClient } from "npm:@supabase/supabase-js@2";

const invalidCredentials = { error: "Usuário/e-mail ou senha inválidos." };
const maxRequestBytes = 8192;
const dummyUserId = "00000000-0000-0000-0000-000000000000";
const productionOrigin = "https://grimorio-dev.vercel.app";
const defaultAllowedOrigins = [
  productionOrigin,
  "https://dev-corvus.github.io",
  "http://localhost:5500",
  "http://127.0.0.1:5500",
];
const allowedOrigins = new Set(
  (Deno.env.get("LOGIN_ALLOWED_ORIGINS") ?? defaultAllowedOrigins.join(","))
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
);

const supabaseUrl = Deno.env.get("SUPABASE_URL");
const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

const serviceClient =
  supabaseUrl && serviceRoleKey
    ? createClient(supabaseUrl, serviceRoleKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      })
    : null;
const authClient =
  supabaseUrl && anonKey
    ? createClient(supabaseUrl, anonKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      })
    : null;

const encoder = new TextEncoder();

function getClientIp(request: Request): string {
  const cloudflareIp = request.headers.get("cf-connecting-ip")?.trim();
  const forwardedIp = request.headers.get("x-forwarded-for")
    ?.split(",")
    .at(-1)
    ?.trim();

  return (cloudflareIp || forwardedIp || "unknown").slice(0, 128).toLowerCase();
}

async function hashRateLimitKey(value: string): Promise<string> {
  if (!serviceRoleKey) {
    throw new Error("Missing server configuration.");
  }

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(serviceRoleKey),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));

  return Array.from(new Uint8Array(signature), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}

async function readJsonBody(
  request: Request,
): Promise<{ payload?: unknown; tooLarge: boolean }> {
  const reader = request.body?.getReader();
  if (!reader) {
    return { tooLarge: false };
  }

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }

    totalBytes += value.byteLength;
    if (totalBytes > maxRequestBytes) {
      await reader.cancel();
      return { tooLarge: true };
    }
    chunks.push(value);
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return { payload: JSON.parse(new TextDecoder().decode(body)), tooLarge: false };
}

function responseHeaders(origin: string): HeadersInit {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Cache-Control": "no-store",
    "Content-Type": "application/json",
    "Vary": "Origin",
  };
}

function jsonResponse(
  origin: string,
  body: Record<string, unknown>,
  status = 200,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: responseHeaders(origin),
  });
}

async function handleLogin(request: Request): Promise<Response> {
  const origin = request.headers.get("origin") ?? "";
  if (!allowedOrigins.has(origin)) {
    return new Response(null, {
      status: 403,
      headers: responseHeaders(productionOrigin),
    });
  }

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: responseHeaders(origin) });
  }

  if (request.method !== "POST") {
    return jsonResponse(origin, { error: "Method not allowed." }, 405);
  }

  if (!serviceClient || !authClient || !serviceRoleKey) {
    return jsonResponse(origin, { error: "Authentication is temporarily unavailable." }, 503);
  }

  let payload: unknown;
  try {
    const parsedBody = await readJsonBody(request);
    if (parsedBody.tooLarge) {
      return jsonResponse(origin, { error: "Invalid request." }, 400);
    }
    payload = parsedBody.payload;
  } catch {
    return jsonResponse(origin, { error: "Invalid request." }, 400);
  }

  if (
    typeof payload !== "object" ||
    payload === null ||
    !("identifier" in payload) ||
    !("password" in payload)
  ) {
    return jsonResponse(origin, { error: "Invalid request." }, 400);
  }

  const { identifier, password } = payload as {
    identifier: unknown;
    password: unknown;
  };
  if (
    typeof identifier !== "string" ||
    typeof password !== "string" ||
    !identifier.trim() ||
    !password ||
    identifier.length > 254 ||
    password.length > 1024
  ) {
    return jsonResponse(origin, { error: "Invalid request." }, 400);
  }

  const normalizedIdentifier = identifier.trim().toLowerCase();
  let rateLimitAllowed: boolean;
  try {
    const { data, error } = await serviceClient.rpc("consume_login_attempt", {
      p_identifier_hash: await hashRateLimitKey(`identifier:${normalizedIdentifier}`),
      p_ip_hash: await hashRateLimitKey(`ip:${getClientIp(request)}`),
    });

    if (error) {
      console.error("Login rate-limit check failed.", error.code ?? "unknown");
      return jsonResponse(origin, { error: "Authentication is temporarily unavailable." }, 503);
    }
    rateLimitAllowed = data === true;
  } catch {
    console.error("Login rate-limit check failed.");
    return jsonResponse(origin, { error: "Authentication is temporarily unavailable." }, 503);
  }

  if (!rateLimitAllowed) {
    return new Response(JSON.stringify({ error: "Too many attempts." }), {
      status: 429,
      headers: { ...responseHeaders(origin), "Retry-After": "900" },
    });
  }

  let email: string | undefined;
  let lookupFailed = false;
  if (normalizedIdentifier.includes("@")) {
    email = normalizedIdentifier;
  } else {
    const { data: profile, error: profileError } = await serviceClient
      .from("profiles")
      .select("id")
      .eq("username", normalizedIdentifier)
      .limit(2);

    if (profileError) {
      console.error("Username lookup failed.", profileError.code ?? "unknown");
      lookupFailed = true;
    }

    const userId = profile?.length === 1 ? profile[0].id : dummyUserId;
    const { data: userResult, error: userError } =
      await serviceClient.auth.admin.getUserById(userId);

    if (userError && userId !== dummyUserId) {
      if (userError.status >= 500) {
        console.error("Auth user lookup failed.", userError.status);
        lookupFailed = true;
      }
    }

    email = userResult?.user?.email ?? undefined;
  }

  const emailForAuth =
    email ?? `invalid-${crypto.randomUUID()}@invalid.invalid`;
  const { data: authResult, error: authError } =
    await authClient.auth.signInWithPassword({
      email: emailForAuth,
      password,
    });

  if (lookupFailed) {
    return jsonResponse(origin, { error: "Authentication is temporarily unavailable." }, 503);
  }

  if (authError || !email || !authResult.session) {
    if (authError && authError.status >= 500) {
      console.error("Password authentication failed.", authError.status);
      return jsonResponse(origin, { error: "Authentication is temporarily unavailable." }, 503);
    }
    return jsonResponse(origin, invalidCredentials, 401);
  }

  return jsonResponse(origin, {
    session: {
      access_token: authResult.session.access_token,
      refresh_token: authResult.session.refresh_token,
    },
  });
}

Deno.serve(handleLogin);
