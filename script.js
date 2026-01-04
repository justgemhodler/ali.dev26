/**
 * Ali Ahmed Portfolio - Script
 * Handles interactivity: parallax, scroll effects, and navigation.
 */

// Global state
const header = document.querySelector('header');
const navLinks = document.querySelectorAll('.nav-links a');
const heroImage = document.querySelector('.image-box img');
const heroBox = document.querySelector('.image-box');
const expCard = document.querySelector('.experience-card');

// Parallax Effect
document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 1024) { // Only on desktop
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        const moveX = (clientX - centerX) / 40;
        const moveY = (clientY - centerY) / 40;

        if (heroImage) heroImage.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
        if (heroBox) heroBox.style.transform = `perspective(1000px) rotateY(${moveX / 2}deg) rotateX(${-moveY / 2}deg)`;
        if (expCard) expCard.style.transform = `translate(${moveX * 1.5}px, ${moveY * 1.5}px)`;
    }
});

// Header & Navigation effects on scroll
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    // Header styling
    if (scrollPos > 50) {
        header.style.background = 'rgba(15, 23, 42, 0.95)';
        header.style.height = '70px';
    } else {
        header.style.background = 'rgba(15, 23, 42, 0.85)';
        header.style.height = '80px';
    }

    // Update active section link
    document.querySelectorAll('section').forEach(section => {
        const top = section.offsetTop - 100;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + id) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Smooth Scroll for Nav Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Modal Logic
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeModal = document.getElementById('closeModal');
const modalOverlay = document.querySelector('.modal-overlay');

const toggleModal = (show) => {
    if (show) {
        loginModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scroll
    } else {
        loginModal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scroll
    }
};

if (loginBtn && loginModal && closeModal) {
    loginBtn.addEventListener('click', () => toggleModal(true));
    closeModal.addEventListener('click', () => toggleModal(false));
    modalOverlay.addEventListener('click', () => toggleModal(false));

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && loginModal.classList.contains('active')) {
            toggleModal(false);
        }
    });
}
