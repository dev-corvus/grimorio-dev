const activeView = document.querySelector(
    ".pre-login-view:not([hidden]), .dashboard-view:not([hidden])"
);
const header = activeView?.querySelector(".site-header") ?? document.querySelector(".site-header");
const menuToggle = header?.querySelector(".mobile-nav-toggle");
const mainNav = header?.querySelector(".main-nav");

if (header && menuToggle && mainNav) {
    const setMenuOpen = (isOpen) => {
        header.classList.toggle("mobile-menu-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação");
    };

    menuToggle.addEventListener("click", () => {
        setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    mainNav.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            setMenuOpen(false);
        }
    });

    document.addEventListener("click", (event) => {
        if (!header.contains(event.target)) {
            setMenuOpen(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });
}
