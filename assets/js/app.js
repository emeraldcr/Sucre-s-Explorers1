/**
 * Comportamientos de la interfaz para Sucre Explorer.
 * Mantiene la navegación y las microinteracciones fuera del HTML.
 */
const TOUR_SECTION_SELECTOR = '.tours-section';
const TOUR_CARD_SELECTOR = '.tour-card.animated';

function setActiveTourCards(activeTourSection) {
    setTimeout(() => {
        const tourCards = activeTourSection.querySelectorAll(TOUR_CARD_SELECTOR);
        tourCards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.1}s`;
            card.classList.add('fade-in-up');
        });
    }, 100);
}

function showTours(category) {
    const categoriesSection = document.getElementById('categories');
    const activeTourSection = document.getElementById(`tours-${category}`);

    if (!categoriesSection || !activeTourSection) {
        return;
    }

    categoriesSection.hidden = true;

    document.querySelectorAll(TOUR_SECTION_SELECTOR).forEach(section => {
        section.classList.remove('active');
        section.querySelectorAll(TOUR_CARD_SELECTOR).forEach(card => {
            card.classList.remove('fade-in-up');
            card.style.transitionDelay = '';
        });
    });

    activeTourSection.classList.add('active');
    setActiveTourCards(activeTourSection);
    activeTourSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function backToCategories() {
    const categoriesSection = document.getElementById('categories');

    document.querySelectorAll(TOUR_SECTION_SELECTOR).forEach(section => {
        section.classList.remove('active');
        section.querySelectorAll(TOUR_CARD_SELECTOR).forEach(card => {
            card.classList.remove('fade-in-up');
            card.style.transitionDelay = '';
        });
    });

    if (categoriesSection) {
        categoriesSection.hidden = false;
        categoriesSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function initMobileNavigation() {
    const toggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (!toggle || !navLinks) {
        return;
    }

    toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!isOpen));
        navLinks.classList.toggle('is-open', !isOpen);
    });

    navLinks.addEventListener('click', event => {
        if (event.target.closest('a')) {
            toggle.setAttribute('aria-expanded', 'false');
            navLinks.classList.remove('is-open');
        }
    });
}

function initTourNavigation() {
    document.querySelectorAll('.category-card[data-category]').forEach(card => {
        card.addEventListener('click', () => showTours(card.dataset.category));
        card.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                showTours(card.dataset.category);
            }
        });
    });

    document.querySelectorAll('[data-back-to-categories]').forEach(button => {
        button.addEventListener('click', backToCategories);
    });
}

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animated:not(.hero-text)');

    if (!('IntersectionObserver' in window)) {
        animatedElements.forEach(element => element.classList.add('fade-in-up'));
        return;
    }

    const observer = new IntersectionObserver((entries, observerInstance) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');

                const cardElements = entry.target.querySelectorAll('.purpose-card, .why-card');
                cardElements.forEach((card, index) => {
                    card.style.transitionDelay = `${index * 0.12}s`;
                });

                observerInstance.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.15
    });

    animatedElements.forEach(element => observer.observe(element));

    const firstElement = animatedElements[0];
    if (firstElement && firstElement.getBoundingClientRect().top < window.innerHeight) {
        firstElement.classList.add('fade-in-up');
    }
}

function initCurrentYear() {
    const year = document.getElementById('current-year');
    if (year) {
        year.textContent = new Date().getFullYear();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initMobileNavigation();
    initTourNavigation();
    initScrollAnimations();
    initCurrentYear();
});
