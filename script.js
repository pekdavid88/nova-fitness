document.addEventListener('DOMContentLoaded', () => {
    // === GALÉRIA LIGHTBOX KEZELŐ ===
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-img');
    const closeBtn = document.querySelector('.close-modal');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentIndex = 0;
    const imageSources = [];

    // Képek összegyűjtése és eseménykezelők
    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        if (img) {
            imageSources.push(img.src);
            item.addEventListener('click', () => {
                currentIndex = index;
                openModal(img.src);
            });
        }
    });

    function openModal(src) {
        if (!modal || !modalImg) return;
        modalImg.src = src;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    function showNext() {
        if (imageSources.length === 0 || !modalImg) return;
        currentIndex = (currentIndex + 1) % imageSources.length;
        modalImg.src = imageSources[currentIndex];
    }

    function showPrev() {
        if (imageSources.length === 0 || !modalImg) return;
        currentIndex = (currentIndex - 1 + imageSources.length) % imageSources.length;
        modalImg.src = imageSources[currentIndex];
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (nextBtn) nextBtn.addEventListener('click', showNext);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!modal || !modal.classList.contains('active')) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });

    // === MOBIL HAMBURGER MENÜ KEZELŐ ===
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (hamburger && navMenu) {
        // Nyitás / csukás kattintásra
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Menü bezárása ha rákattintunk egy linkre
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
});

// === KÉTNYELVŰ KEZELŐ JAVÍTOTT DISPLAY TULAJDONSÁGOKKAL ===
function setLanguage(lang) {
    const huElements = document.querySelectorAll('.lang-hu');
    const skElements = document.querySelectorAll('.lang-sk');
    const btnHu = document.getElementById('btn-hu');
    const btnSk = document.getElementById('btn-sk');

    if (lang === 'hu') {
        // Magyar elemek kezelése
        huElements.forEach(el => {
            if (el.tagName.toLowerCase() === 'option') {
                el.style.setProperty('display', 'block', 'important');
            } else if (el.classList.contains('btn-nav-cta')) {
                el.style.setProperty('display', 'inline-block', 'important');
            } else {
                el.style.display = ''; // Visszaáll az alapértelmezett CSS-re
            }
        });

        // Szlovák elemek teljes elrejtése
        skElements.forEach(el => {
            el.style.setProperty('display', 'none', 'important');
        });

        if (btnHu) btnHu.classList.add('active');
        if (btnSk) btnSk.classList.remove('active');
        document.documentElement.lang = 'hu';
    } else {
        // Magyar elemek teljes elrejtése
        huElements.forEach(el => {
            el.style.setProperty('display', 'none', 'important');
        });

        // Szlovák elemek kezelése
        skElements.forEach(el => {
            if (el.tagName.toLowerCase() === 'option') {
                el.style.setProperty('display', 'block', 'important');
            } else if (el.classList.contains('btn-nav-cta')) {
                el.style.setProperty('display', 'inline-block', 'important');
            } else {
                el.style.display = ''; // Visszaáll az alapértelmezett CSS-re
            }
        });

        if (btnHu) btnHu.classList.remove('active');
        if (btnSk) btnSk.classList.add('active');
        document.documentElement.lang = 'sk';
    }
}