
document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    const root = document.getElementById("rudra-blog");

    if (!root) return;

    const search = root.querySelector("#rb-search-input");

    const filters = [
        ...root.querySelectorAll(".rb-filter")
    ];

    const cards = [
        ...root.querySelectorAll(".rb-article-card")
    ];

    const resultCount = root.querySelector("#rb-result-count");
    const emptyState = root.querySelector("#rb-empty-state");
    const emptyMessage = root.querySelector("#rb-empty-message");

    let activeCategory = "all";

    function filterArticles() {

        const query = (search?.value || "")
            .trim()
            .toLowerCase();

        let visibleCount = 0;

        cards.forEach(card => {

            const category = card.dataset.category || "";

            const keywords = card.dataset.keywords || "";

            const content = (
                card.textContent + " " + keywords
            ).toLowerCase();

            const categoryMatch =
                activeCategory === "all" ||
                category === activeCategory;

            const searchMatch = query
                .split(/\s+/)
                .every(word => content.includes(word));

            const visible = categoryMatch && searchMatch;

            card.hidden = !visible;

            if (visible) visibleCount++;

        });

        if (resultCount) {

            resultCount.textContent =
                `${visibleCount} ${visibleCount === 1
                    ? "article"
                    : "articles"}`;

        }

        if (emptyState) {
            emptyState.hidden = visibleCount !== 0;
        }

        if (emptyMessage) {

            emptyMessage.textContent = cards.length === 0
                ? "New technical articles will be available here."
                : "Try a different search or select another category.";

        }

    }

    filters.forEach(button => {

        button.addEventListener("click", () => {

            activeCategory = button.dataset.category || "all";

            filters.forEach(item => {

                const active = item === button;

                item.classList.toggle("active", active);

                item.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            });

            filterArticles();

        });

    });

    search?.addEventListener("input", filterArticles);

    filterArticles();

});
