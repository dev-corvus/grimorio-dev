import { supabase } from "./backend/supabaseClient.js";

const accountTrigger = document.querySelector("#account-trigger");
const accountMenu = document.querySelector("#account-menu");
const accountMessage = document.querySelector("#account-message");
const welcomeName = document.querySelector("#welcome-title span");
const logoutLink = document.querySelector("#logout-link");
const registrationNavItem = document
    .querySelector('.main-nav a[href="cadastro.html"]')
    ?.closest("li");

function updateAccount(user) {
    if (registrationNavItem) registrationNavItem.hidden = Boolean(user);
    if (!accountTrigger) return;

    const username =
        user?.user_metadata?.username?.trim() ||
        user?.email?.split("@")[0] ||
        "Usuário";

    if (welcomeName) welcomeName.textContent = username;
    accountTrigger.textContent = username.charAt(0).toUpperCase();
    accountTrigger.setAttribute("aria-label", `Abrir menu da conta de ${username}`);
}

if (supabase) {
    supabase.auth.onAuthStateChange((_event, session) => {
        updateAccount(session?.user ?? null);
    });
}

function setMenuOpen(isOpen) {
    if (!accountTrigger || !accountMenu) return;

    accountTrigger.setAttribute("aria-expanded", String(isOpen));
    accountMenu.hidden = !isOpen;
}

if (accountTrigger && accountMenu) {
    accountTrigger.addEventListener("click", () => {
        setMenuOpen(accountMenu.hidden);
    });

    document.addEventListener("click", (event) => {
        if (!event.target.closest(".account")) {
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
            if (accountMessage) accountMessage.textContent = menuButton.dataset.message;
            setMenuOpen(false);
        }
    });
}

logoutLink?.addEventListener("click", async (event) => {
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

const studyList = document.querySelector(".study-list");
studyList?.addEventListener("click", (event) => {
    const studyButton = event.target.closest("[data-message]");
    if (studyButton && accountMessage) {
        accountMessage.textContent = studyButton.dataset.message;
    }
});
