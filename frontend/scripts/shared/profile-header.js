import { supabase } from "./supabaseClient.js";

const cacheKey = (userId) => `grimorio-profile-header:${userId}`;

export function getCachedProfileHeader(userId) {
    try {
        const cached = sessionStorage.getItem(cacheKey(userId));
        if (!cached) return null;

        const profile = JSON.parse(cached);
        if (typeof profile.username !== "string" || typeof profile.avatar_url !== "string") {
            sessionStorage.removeItem(cacheKey(userId));
            return null;
        }
        return profile;
    } catch (error) {
        console.warn("Não foi possível ler o cache do perfil:", error);
        return null;
    }
}

export function applyProfileHeader(profile, user) {
    const username =
        profile?.username?.trim() ||
        user?.user_metadata?.username?.trim() ||
        user?.email?.split("@")[0] ||
        "Usuário";
    const avatarUrl = profile?.avatar_url || "";
    const accountTrigger = document.querySelector("#account-trigger");
    const greetingName = document.querySelector("#welcome-title span");

    if (greetingName) greetingName.textContent = username;
    if (accountTrigger) {
        accountTrigger.setAttribute("aria-label", `Abrir menu da conta de ${username}`);
        accountTrigger.replaceChildren();

        if (avatarUrl) {
            const image = document.createElement("img");
            image.src = avatarUrl;
            image.alt = "";
            image.decoding = "async";
            image.loading = "eager";
            accountTrigger.append(image);
            accountTrigger.classList.add("account-trigger--photo");
        } else {
            accountTrigger.textContent = username.slice(0, 1).toUpperCase();
            accountTrigger.classList.remove("account-trigger--photo");
        }
    }

    if (user?.id) {
        try {
            sessionStorage.setItem(cacheKey(user.id), JSON.stringify({
                username,
                avatar_url: avatarUrl,
            }));
        } catch (error) {
            console.warn("Não foi possível guardar o cache do perfil:", error);
        }
    }
}

export async function initializeProfileHeader() {
    if (!supabase) return;

    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) {
        console.error("Erro ao carregar a sessão do cabeçalho:", sessionError);
        return;
    }

    const user = sessionData.session?.user;
    if (!user) return;

    applyProfileHeader(getCachedProfileHeader(user.id), user);

    const { data: profile, error } = await supabase
        .from("profiles")
        .select("username, avatar_url")
        .eq("id", user.id)
        .maybeSingle();
    if (error) {
        console.error("Erro ao carregar o perfil do cabeçalho:", error);
        return;
    }

    applyProfileHeader(profile || {}, user);
}
