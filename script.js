document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-links a');

    // Hamburger menü nyitás / zárás kattintásra
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Menü bezárása, ha egy linkre kattintunk (mobilon hasznos)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
});


//Galéria

const galleryItems = document.querySelectorAll('.gallery-item');
        const lightbox = document.getElementById('galleryLightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const closeBtn = document.getElementById('closeLightbox');
        const prevBtn = document.getElementById('prevLightbox');
        const nextBtn = document.getElementById('nextLightbox');

        // Összegyűjtjük a képek forrásait (src) egy tömbbe
        const imagesSrcArray = Array.from(galleryItems).map(item => item.querySelector('img').src);
        let currentIndex = 0;

        // Kép frissítése a Lightboxban animációs hatással
        function updateLightboxImage(index) {
            currentIndex = index;
            lightboxImg.src = imagesSrcArray[currentIndex];
        }

        // Lapozás funkció végtelenítéssel
        function showNextImage() {
            // Ha az utolsó képen vagyunk, a következő a 0 (elölről kezdi)
            let nextIndex = currentIndex + 1;
            if (nextIndex >= imagesSrcArray.length) {
                nextIndex = 0;
            }
            updateLightboxImage(nextIndex);
        }

        function showPrevImage() {
            // Ha az első képen vagyunk, az előző az utolsó index lesz
            let prevIndex = currentIndex - 1;
            if (prevIndex < 0) {
                prevIndex = imagesSrcArray.length - 1;
            }
            updateLightboxImage(prevIndex);
        }

        // Megnyitás események a rács elemeire
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const index = parseInt(item.getAttribute('data-index'));
                updateLightboxImage(index);
                lightbox.classList.add('active');
            });
        });

        // Navigációs gombok eseménykezelői
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Megakadályozza, hogy a háttér kattintás bezárja
            showNextImage();
        });

        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showPrevImage();
        });

        // Kattintás magára a képre -> Lapozás előre
        lightboxImg.addEventListener('click', (e) => {
            e.stopPropagation();
            showNextImage();
        });

        // Bezárás gomb
        closeBtn.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });

        // Bezárás a sötét háttérre kattintva
        lightbox.addEventListener('click', (event) => {
            if (event.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });

        // Billentyűzet támogatás (Nyilak a lapozáshoz, ESC a bezáráshoz)
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            
            if (e.key === 'ArrowRight') {
                showNextImage();
            } else if (e.key === 'ArrowLeft') {
                showPrevImage();
            } else if (e.key === 'Escape') {
                lightbox.classList.remove('active');
            }
        });
        
// Előtűnő görgetés animáció

document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null,         // A böngésző ablakot veszi alapul
        rootMargin: '0px 0px -80px 0px', // 80px-szel azelőtt triggerel, hogy az elem elérné a kijelző alját
        threshold: 0.15     // Akkor indul, ha az elem 15%-a már látható
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Osztály hozzáadása, ami elindítja a CSS átmenetet
                entry.target.classList.add('is-visible');
                
                // A kulcsfontosságú lépés: leállítjuk az elem figyelését,
                // így az animáció soha többé nem resetelődik vagy ismétlődik meg.
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Megkeressük az összes animálandó elemet és rákötjük a figyelőt
    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
    elementsToAnimate.forEach(element => scrollObserver.observe(element));
});

//FOOTER

// Az aktuális évszám automatikus generálása és frissítése a footerben
document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

//ÜZENETKÜLDŐ ÜRLAP MODAL

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("contactModal");
    const closeMbtn = document.getElementById("closeModalBtn");
    const contactForm = document.getElementById("modalContactForm");
    const successPopup = document.getElementById("successPopup");
    const closeSbtn = document.getElementById("closeSuccessBtn");

    // --- MODAL NYITÁSA ---
    // Ezt a függvényt meghívhatod bármelyik gomb eseménykezelőjéből
    window.openContactModal = function(e) {
        if(e) e.preventDefault();
        modal.classList.add("active");
        document.body.style.overflow = "hidden"; // Háttér görgetés letiltása
    };

    // --- MODAL ZÁRÁSA ---
    function closeModal() {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    }

    closeMbtn.addEventListener("click", closeModal);
    modal.querySelector(".modal-overlay").addEventListener("click", closeModal);

    // --- FORMSPREE AJAX BEKÜLDÉS ÉS POP-UP ---
    if (contactForm) {
        contactForm.addEventListener("submit", async function(event) {
            event.preventDefault();
            const formSubmitBtn = contactForm.querySelector(".btn-submit");
            const originalBtnText = formSubmitBtn.textContent;
            
            // Betöltési állapot visszajelzés a gombon
            formSubmitBtn.textContent = "Odosiela sa...";
            formSubmitBtn.disabled = true;

            const data = new FormData(event.target);
            
            try {
                const response = await fetch(event.target.action, {
                    method: 'POST',
                    body: data,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    // Sikeres küldés esetén:
                    contactForm.reset(); // Űrlap ürítése
                    closeModal();        // Modal bezárása
                    showSuccessPopup();  // Pop-up megjelenítése
                } else {
                    alert("Chyba pri odosielaní. Skúste to prosím neskôr.");
                }
            } catch (error) {
                alert("Chyba siete. Skontrolujte pripojenie.");
            } finally {
                formSubmitBtn.textContent = originalBtnText;
                formSubmitBtn.disabled = false;
            }
        });
    }

    // --- SIKER POP-UP KEZELÉSE ---
    function showSuccessPopup() {
        successPopup.classList.add("show");
        
        // 6 másodperc után automatikusan eltűnik
        setTimeout(() => {
            successPopup.classList.remove("show");
        }, 6000);
    }

    closeSbtn.addEventListener("click", () => {
        successPopup.classList.remove("show");
    });
});