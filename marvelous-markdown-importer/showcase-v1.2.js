//========================================================================================================
//-- MARVELOUS MARKDOWN IMPORTER SHOWCASE | VERSION 1.2
//-- OVERVIEW: Browse six feature images and inspect a screenshot in an accessible native dialog.
//-- FUNCTION OUTLINE: showSlide, setZoom, openLightbox; side controls, thumbnails, keyboard, and touch.
//-- NOTES: No automatic playback. Without JavaScript, images remain ordinary same-tab links.
//========================================================================================================

(() => {
    'use strict';

    //-- Gather the gallery controls.
    const carousel    = document.querySelector('.carousel');
    const slides      = Array.from(carousel.querySelectorAll('.slide'));
    const thumbnails  = carousel.querySelector('.thumbs');
    const controls    = carousel.querySelector('.carousel-controls');
    const status      = document.getElementById('slide-status');
    const dialog      = document.querySelector('.lightbox');
    const dialogImage = document.getElementById('lightbox-image');
    const dialogTitle = document.getElementById('lightbox-title');
    const zoomButton  = document.getElementById('zoom-toggle');
    const imagePanel  = dialog.querySelector('.lightbox-image');
    const thumbButtons = [];
    let currentIndex   = 0;
    let pointerStart   = null;
    let suppressClick  = false;

    //----------------------------------------------------------------------------------------------------
    //-- Show a feature and update its thumbnail and announcement.
    const showSlide = (index) => {
        currentIndex = ((index % slides.length) + slides.length) % slides.length;

        slides.forEach((slide, slideIndex) => {
            slide.hidden = slideIndex !== currentIndex;
            thumbButtons[slideIndex].setAttribute('aria-current', String(slideIndex === currentIndex));
        });

        status.textContent = (currentIndex + 1) + ' / ' + slides.length + ' · ' + slides[currentIndex].dataset.title;
    };

    //----------------------------------------------------------------------------------------------------
    //-- Switch between a fitted image and its actual pixel size.
    const setZoom = (zoomed) => {
        imagePanel.classList.toggle('is-zoomed', zoomed);
        zoomButton.setAttribute('aria-pressed', String(zoomed));
        zoomButton.textContent = zoomed ? 'Fit image' : 'Actual size';
        imagePanel.scrollTop  = 0;
        imagePanel.scrollLeft = 0;
    };

    //----------------------------------------------------------------------------------------------------
    //-- Open the original screenshot; the browser manages dialog focus and Escape.
    const openLightbox = (slide) => {
        const image = slide.querySelector('img');

        dialogImage.src = slide.querySelector('a').href;
        dialogImage.alt = image.alt;
        dialogTitle.textContent = slide.dataset.title;
        setZoom(false);
        dialog.showModal();
        document.body.classList.add('modal-open');
    };

    //-- Build labeled thumbnail buttons from the existing figures.
    slides.forEach((slide, index) => {
        const button = document.createElement('button');
        const image  = document.createElement('img');
        const label  = document.createElement('span');

        button.type      = 'button';
        button.className = 'thumb';
        button.setAttribute('aria-label', 'Show ' + slide.dataset.title);
        image.src     = slide.querySelector('img').src;
        image.alt     = '';
        image.loading = 'lazy';
        image.width   = 480;
        image.height  = 320;
        label.textContent = slide.dataset.title;
        button.append(image, label);
        button.addEventListener('click', () => showSlide(index));
        thumbnails.appendChild(button);
        thumbButtons.push(button);

        slide.querySelector('a').addEventListener('click', (event) => {
            if (suppressClick) {
                event.preventDefault();
                suppressClick = false;
                return;
            }

            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
            if (typeof dialog.showModal !== 'function') return;

            event.preventDefault();
            openLightbox(slide);
        });
    });

    //-- Browse without moving focus away from the active control.
    carousel.querySelectorAll('[data-step]').forEach((button) => {
        button.addEventListener('click', () => showSlide(currentIndex + Number(button.dataset.step)));
    });

    carousel.addEventListener('keydown', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;

        event.preventDefault();

        if (event.key === 'ArrowLeft') showSlide(currentIndex - 1);
        if (event.key === 'ArrowRight') showSlide(currentIndex + 1);
        if (event.key === 'Home') showSlide(0);
        if (event.key === 'End') showSlide(slides.length - 1);
    });

    //-- Let touch users swipe horizontally while preserving vertical page scrolling.
    const stage = carousel.querySelector('.stage');

    stage.style.touchAction = 'pan-y';
    stage.addEventListener('pointerdown', (event) => {
        suppressClick = false;
        pointerStart = event.pointerType === 'touch' ? { x: event.clientX, y: event.clientY } : null;
    });

    stage.addEventListener('pointerup', (event) => {
        if (!pointerStart) return;

        const deltaX = event.clientX - pointerStart.x;
        const deltaY = event.clientY - pointerStart.y;

        pointerStart = null;

        if (Math.abs(deltaX) < 60 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

        suppressClick = true;
        showSlide(currentIndex + (deltaX < 0 ? 1 : -1));
    });

    stage.addEventListener('pointercancel', () => { pointerStart = null; });

    //-- Close and zoom the enlarged view.
    document.getElementById('close-lightbox').addEventListener('click', () => dialog.close());
    zoomButton.addEventListener('click', () => setZoom(zoomButton.getAttribute('aria-pressed') !== 'true'));
    dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
    dialog.addEventListener('click', (event) => {
        const bounds = dialog.getBoundingClientRect();

        if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) {
            dialog.close();
        }
    });

    //-- Reveal the interactive controls only after setup succeeds.
    showSlide(0);
    controls.hidden   = false;
    thumbnails.hidden = false;
    carousel.querySelectorAll('.side-control').forEach((button) => { button.hidden = false; });
    carousel.classList.add('is-ready');
})();
