(() => {
    const sidebar = document.querySelector("[data-sidebar]");
    const list = document.querySelector("[data-sidebar-list]");
    if (!sidebar || !list) return;

    const headings = Array.from(document.querySelectorAll("main h2"));
    if (headings.length === 0) {
        sidebar.hidden = true;
        return;
    }

    const usedIds = new Set(
        Array.from(document.querySelectorAll("[id]")).map((el) => el.id)
    );

    const slugify = (text) => {
        const base = text
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-") || "section";

        let candidate = base;
        let index = 2;
        while (usedIds.has(candidate)) {
            candidate = `${base}-${index}`;
            index += 1;
        }
        usedIds.add(candidate);
        return candidate;
    };

    const linkMap = new Map();

    headings.forEach((heading) => {
        if (!heading.id) {
            heading.id = slugify(heading.textContent || "");
        }

        const item = document.createElement("li");
        item.className = "page-sidebar__item";

        const link = document.createElement("a");
        link.className = "page-sidebar__link";
        link.href = `#${heading.id}`;
        link.textContent = heading.textContent?.trim() || heading.id;

        link.addEventListener("click", (event) => {
            event.preventDefault();
            heading.scrollIntoView({ behavior: "smooth", block: "start" });
            history.replaceState(null, "", `#${heading.id}`);
            setActive(heading.id);
        });

        item.appendChild(link);
        list.appendChild(item);
        linkMap.set(heading.id, link);
    });

    const setActive = (id) => {
        linkMap.forEach((link, key) => {
            link.classList.toggle("is-active", key === id);
        });
    };

    setActive(headings[0].id);

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((entry) => entry.isIntersecting);
                if (visible) {
                    setActive(visible.target.id);
                }
            },
            { rootMargin: "-10% 0px -75% 0px", threshold: 0 }
        );

        headings.forEach((heading) => observer.observe(heading));
    }
})();
