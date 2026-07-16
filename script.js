document.addEventListener('DOMContentLoaded', () => {
    // Elemek kiválasztása
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-img');
    const closeBtn = document.querySelector('.close-modal');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentIndex = 0; // Itt tároljuk, épp melyik képet nézzük
    const imageSources = []; // A képek útvonalainak listája

    // Képek kigyűjtése a galériából és kattintás esemény hozzáadása
    galleryItems.forEach((item, index) => {
        const imgSrc = item.querySelector('img').src;
        imageSources.push(imgSrc);

        item.addEventListener('click', () => {
            currentIndex = index;
            openModal(imgSrc);
        });
    });

    // Modal megnyitása
    function openModal(src) {
        modalImg.src = src;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Háttér görgetésének letiltása
    }

    // Modal bezárása
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Háttér görgetés visszaállítása
    }

    // Következő kép (Végtelenítve: maradékos osztással)
    function showNext() {
        currentIndex = (currentIndex + 1) % imageSources.length;
        modalImg.src = imageSources[currentIndex];
    }

    // Előző kép (Végtelenítve)
    function showPrev() {
        currentIndex = (currentIndex - 1 + imageSources.length) % imageSources.length;
        modalImg.src = imageSources[currentIndex];
    }

    // Gombok eseményei
    closeBtn.addEventListener('click', closeModal);
    nextBtn.addEventListener('click', showNext);
    prevBtn.addEventListener('click', showPrev);

    // Bezárás, ha a kép mellé (a sötét háttérre) kattintanak
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Billentyűzet támogatás
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return; // Csak ha nyitva van a modal
        
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });
});

//Kétnyelvű kezelő Script
function setLanguage(lang) {
            const huElements = document.querySelectorAll('.lang-hu');
            const skElements = document.querySelectorAll('.lang-sk');
            const btnHu = document.getElementById('btn-hu');
            const btnSk = document.getElementById('btn-sk');

            if (lang === 'hu') {
                huElements.forEach(el => el.style.display = '');
                skElements.forEach(el => el.style.display = 'none');
                btnHu.classList.add('active');
                btnSk.classList.remove('active');
                document.documentElement.lang = 'hu';
            } else {
                huElements.forEach(el => el.style.display = 'none');
                skElements.forEach(el => el.style.display = '');
                btnHu.classList.remove('active');
                btnSk.classList.add('active');
                document.documentElement.lang = 'sk';
            }
        }