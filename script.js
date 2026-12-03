import { supabase } from "./backend/supabaseClient.js";

const dashboardView = document.querySelector(".dashboard-view");
const accountTrigger = document.querySelector("#account-trigger");
const accountMenu = document.querySelector("#account-menu");
const accountMessage = document.querySelector("#account-message");
const welcomeName = document.querySelector("#welcome-title span");
const logoutLink = document.querySelector("#logout-link");

function updateAccount(user) {
    const username =
        user?.user_metadata?.username?.trim() ||
        user?.email?.split("@")[0] ||
        "Usuário";

    welcomeName.textContent = username;
    accountTrigger.textContent = username.charAt(0).toUpperCase();
    accountTrigger.setAttribute("aria-label", `Abrir menu da conta de ${username}`);
}

if (supabase) {
    supabase.auth.onAuthStateChange((_event, session) => {
        updateAccount(session?.user ?? null);
    });
}

function setMenuOpen(isOpen) {
    accountTrigger.setAttribute("aria-expanded", String(isOpen));
    accountMenu.hidden = !isOpen;
}

accountTrigger.addEventListener("click", () => {
    setMenuOpen(accountMenu.hidden);
});

document.addEventListener("click", (event) => {
    if (dashboardView.contains(event.target) && !event.target.closest(".account")) {
        setMenuOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !accountMenu.hidden) {
        setMenuOpen(false);
        accountTrigger.focus();
    }
});

accountMenu.addEventListener("click", (event) => {
    const menuButton = event.target.closest("[data-message]");
    if (menuButton) {
        accountMessage.textContent = menuButton.dataset.message;
        setMenuOpen(false);
    }
});

logoutLink.addEventListener("click", async (event) => {
    event.preventDefault();
    accountMessage.textContent = "";

    if (!supabase) {
        accountMessage.textContent = "Não foi possível encerrar a sessão.";
        return;
    }

    try {
        const { error } = await supabase.auth.signOut();
        if (error) {
            accountMessage.textContent = "Não foi possível encerrar a sessão. Tente novamente.";
            return;
        }
    } catch {
        accountMessage.textContent = "Não foi possível encerrar a sessão. Tente novamente.";
        return;
    }

    window.location.replace("cadastro.html?mode=login");
});

document.querySelector(".study-list").addEventListener("click", (event) => {
    const studyButton = event.target.closest("[data-message]");
    if (studyButton) {
        accountMessage.textContent = studyButton.dataset.message;
    }
});
