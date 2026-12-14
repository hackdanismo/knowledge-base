(() => {
    const nav = document.querySelector(".site-nav");
    if (!nav) return;

    const mobileToggle = nav.querySelector(".site-nav__mobile-toggle");
    const menu = nav.querySelector(".site-nav__menu");
    const megaItems = Array.from(nav.querySelectorAll("[data-mega-item]"));
    const desktopQuery = window.matchMedia("(min-width: 821px)");

    function closeAllPanels(exceptItem = null) {
        for (const item of megaItems) {
            if (item === exceptItem) continue;
            const trigger = item.querySelector(".site-nav__trigger");
            const panel = item.querySelector(".mega-panel");
            if (trigger) trigger.setAttribute("aria-expanded", "false");
            if (panel) panel.hidden = true;
        }
    }

    function openPanel(item) {
        closeAllPanels(item);
        const trigger = item.querySelector(".site-nav__trigger");
        const panel = item.querySelector(".mega-panel");
        if (trigger) trigger.setAttribute("aria-expanded", "true");
        if (panel) panel.hidden = false;
    }

    function togglePanel(item) {
        const trigger = item.querySelector(".site-nav__trigger");
        const isOpen = trigger && trigger.getAttribute("aria-expanded") === "true";
        if (isOpen) {
            closeAllPanels();
        } else {
            openPanel(item);
        }
    }

    for (const item of megaItems) {
        const trigger = item.querySelector(".site-nav__trigger");
        if (!trigger) continue;

        let closeTimer = null;

        trigger.addEventListener("click", (event) => {
            event.preventDefault();
            togglePanel(item);
        });

        item.addEventListener("mouseenter", () => {
            if (!desktopQuery.matches) return;
            clearTimeout(closeTimer);
            openPanel(item);
        });

        item.addEventListener("mouseleave", () => {
            if (!desktopQuery.matches) return;
            closeTimer = setTimeout(() => {
                const isExpanded = trigger.getAttribute("aria-expanded") === "true";
                if (isExpanded) {
                    closeAllPanels();
                }
            }, 120);
        });
    }

    if (mobileToggle && menu) {
        mobileToggle.addEventListener("click", () => {
            const isOpen = mobileToggle.getAttribute("aria-expanded") === "true";
            mobileToggle.setAttribute("aria-expanded", String(!isOpen));
            menu.classList.toggle("is-open", !isOpen);
            if (isOpen) {
                closeAllPanels();
            }
        });
    }

    document.addEventListener("click", (event) => {
        if (!nav.contains(event.target)) {
            closeAllPanels();
            if (mobileToggle && menu && !desktopQuery.matches) {
                mobileToggle.setAttribute("aria-expanded", "false");
                menu.classList.remove("is-open");
            }
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeAllPanels();
            if (mobileToggle && menu && !desktopQuery.matches) {
                mobileToggle.setAttribute("aria-expanded", "false");
                menu.classList.remove("is-open");
            }
        }
    });
})();
