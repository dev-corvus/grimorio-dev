import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = "https://ecbizusbcyxfxoibyhhw.supabase.co";
const supabaseAnonKey = "sb_publishable_Vdg5q-sx9qhyvhqWDLTeuQ_ue2eNNFo";

function getJwtRole(key) {
  const payload = key.split(".")[1];
  if (!payload) return null;

  try {
    const normalizedPayload = payload.replace(/-/g, "+").replace(/_/g, "/");
    const paddedPayload =
      normalizedPayload + "=".repeat((4 - (normalizedPayload.length % 4)) % 4);
    const decodedPayload = atob(paddedPayload);
    return JSON.parse(decodedPayload).role ?? null;
  } catch {
    return null;
  }
}

const isPlaceholder = supabaseAnonKey.startsWith("REPLACE_WITH_");
const isSecretKey =
  supabaseAnonKey.startsWith("sb_secret_") ||
  getJwtRole(supabaseAnonKey) === "service_role";

export const supabaseConfigError = isPlaceholder
  ? "Supabase is not configured. Set a publishable or anon key in frontend/scripts/shared/supabaseClient.js."
  : isSecretKey
    ? "A Supabase secret/service-role key cannot be used in the browser. Use a publishable or anon key."
    : null;

export const supabase = supabaseConfigError
  ? null
  : createClient(supabaseUrl, supabaseAnonKey);