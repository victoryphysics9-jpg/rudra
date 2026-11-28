
document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    const root = document.getElementById("rudra-article");

    if (!root) return;

    const article = root.querySelector(".rba-content");
    const readingTime = root.querySelector("#rba-reading-time");

    // Estimated reading time

    if (article && readingTime) {

        const words = article.textContent
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .length;

        const minutes = Math.max(
            1,
            Math.ceil(words / 200)
        );

        readingTime.textContent =
            `${minutes} min read`;

    }

    // Table of contents

    const links = [
        ...root.querySelectorAll(".rba-toc a")
    ];

    const sections = links.map(link => {

        const id = link.getAttribute("href")?.slice(1);

        return {
            link,
            section: id
                ? document.getElementById(id)
                : null
        };

    }).filter(item => item.section);

    if (!sections.length) return;

    function updateActiveSection() {

        let current = null;

        sections.forEach(item => {

            if (
                item.section.getBoundingClientRect().top
                <= 150
            ) {
                current = item;
            }

        });

        sections.forEach(item => {

            const active = item === current;

            item.link.classList.toggle("active", active);

            if (active) {
                item.link.setAttribute(
                    "aria-current",
                    "location"
                );
            } else {
                item.link.removeAttribute("aria-current");
            }

        });

    }

    let scheduled = false;

    window.addEventListener("scroll", () => {

        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(() => {

            updateActiveSection();

            scheduled = false;

        });

    }, { passive: true });

    window.addEventListener("resize", updateActiveSection);

    updateActiveSection();

});
