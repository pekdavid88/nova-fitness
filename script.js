/* ==========================================================
   Nova Fitness – vanilla JS
   - Gallery lightbox with keyboard + click nav
   - Mobile hamburger menu
   - Two-language switch (HU / SK)
   - Purchase form: friendly success message
   ========================================================== */

(function () {
    "use strict";

    /* -------- LANGUAGE SWITCH (globális, hogy a HTML onclick elérje) -------- */
    function setLanguage(lang) {
        const huElements = document.querySelectorAll(".lang-hu");
        const skElements = document.querySelectorAll(".lang-sk");
        const btnHu = document.getElementById("btn-hu");
        const btnSk = document.getElementById("btn-sk");

        function applyDisplay(el, show) {
            if (!show) {
                el.style.setProperty("display", "none", "important");
                return;
            }
            const tag = el.tagName.toLowerCase();
            if (tag === "option") {
                el.style.setProperty("display", "block", "important");
            } else if (tag === "a" || tag === "button" || el.classList.contains("btn")) {
                el.style.setProperty("display", "inline-block", "important");
            } else if (tag === "span") {
                el.style.setProperty("display", "inline", "important");
            } else {
                el.style.setProperty("display", "block", "important");
            }
        }

        huElements.forEach((el) => applyDisplay(el, lang === "hu"));
        skElements.forEach((el) => applyDisplay(el, lang === "sk"));

        if (btnHu) btnHu.classList.toggle("active", lang === "hu");
        if (btnSk) btnSk.classList.toggle("active", lang === "sk");

        document.documentElement.lang = lang;

        // Sync <select> to a visible option so display:none does not leave a hidden option selected
        const select = document.getElementById("pass-type");
        if (select) {
            const currentValue = select.value;
            const visibleOption = Array.from(select.options).find(
                (o) => o.classList.contains("lang-" + lang) && o.value === currentValue,
            );
            if (visibleOption) {
                select.value = visibleOption.value;
            }
        }

        try {
            localStorage.setItem("nova-lang", lang);
        } catch (e) {
            /* ignore */
        }
    }
    window.setLanguage = setLanguage;

    /* -------- DOM READY -------- */
    document.addEventListener("DOMContentLoaded", () => {
        /* GALLERY / LIGHTBOX */
        const galleryItems = document.querySelectorAll(".gallery-item");
        const modal = document.getElementById("gallery-modal");
        const modalImg = document.getElementById("modal-img");
        const closeBtn = document.querySelector(".close-modal");
        const prevBtn = document.querySelector(".prev-btn");
        const nextBtn = document.querySelector(".next-btn");

        const imageSources = [];
        let currentIndex = 0;

        galleryItems.forEach((item, index) => {
            const img = item.querySelector("img");
            if (!img) return;
            imageSources.push(img.src);
            item.addEventListener("click", () => {
                currentIndex = index;
                openModal(img.src);
            });
        });

        function openModal(src) {
            if (!modal || !modalImg) return;
            modalImg.src = src;
            modal.classList.add("active");
            document.body.style.overflow = "hidden";
        }
        function closeModal() {
            if (!modal) return;
            modal.classList.remove("active");
            document.body.style.overflow = "";
        }
        function showNext() {
            if (!imageSources.length || !modalImg) return;
            currentIndex = (currentIndex + 1) % imageSources.length;
            modalImg.src = imageSources[currentIndex];
        }
        function showPrev() {
            if (!imageSources.length || !modalImg) return;
            currentIndex = (currentIndex - 1 + imageSources.length) % imageSources.length;
            modalImg.src = imageSources[currentIndex];
        }

        if (closeBtn) closeBtn.addEventListener("click", closeModal);
        if (nextBtn) nextBtn.addEventListener("click", showNext);
        if (prevBtn) prevBtn.addEventListener("click", showPrev);
        if (modal) {
            modal.addEventListener("click", (e) => {
                if (e.target === modal) closeModal();
            });
        }
        document.addEventListener("keydown", (e) => {
            if (!modal || !modal.classList.contains("active")) return;
            if (e.key === "Escape") closeModal();
            if (e.key === "ArrowRight") showNext();
            if (e.key === "ArrowLeft") showPrev();
        });

        /* MOBIL HAMBURGER MENÜ */
        const hamburger = document.getElementById("hamburger");
        const navMenu = document.getElementById("nav-menu");
        const navAnchors = document.querySelectorAll(".nav-links a");

        if (hamburger && navMenu) {
            hamburger.addEventListener("click", () => {
                hamburger.classList.toggle("active");
                navMenu.classList.toggle("active");
            });
            navAnchors.forEach((link) => {
                link.addEventListener("click", () => {
                    hamburger.classList.remove("active");
                    navMenu.classList.remove("active");
                });
            });
        }

        /* FORM – barátságos visszajelzés */
        const form = document.getElementById("purchase-form");
        if (form) {
            form.addEventListener("submit", (e) => {
                e.preventDefault();
                const lang = document.documentElement.lang === "sk" ? "sk" : "hu";
                const msg =
                    lang === "sk"
                        ? "Ďakujeme! Vašu požiadavku sme prijali, čoskoro sa vám ozveme."
                        : "Köszönjük! Igényedet fogadtuk, hamarosan felvesszük veled a kapcsolatot.";
                alert(msg);
                form.reset();
            });
        }

        /* ALAPÉRTELMEZETT NYELV */
        let saved = "hu";
        try {
            const s = localStorage.getItem("nova-lang");
            if (s === "sk" || s === "hu") saved = s;
        } catch (e) {
            /* ignore */
        }
        setLanguage(saved);
    });
})();
