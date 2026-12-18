// Typing effect in the hero
const typingEl = document.getElementById('typing');
const roles = ['Frontend Developer', 'Web Developer', 'Problem Solver'];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typingEl) {
    if (reduceMotion) {
        typingEl.textContent = roles[0];
    } else {
        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        const type = () => {
            const current = roles[roleIndex];
            typingEl.textContent = current.slice(0, charIndex);

            if (!deleting && charIndex < current.length) {
                charIndex++;
                setTimeout(type, 90);
            } else if (!deleting) {
                deleting = true;
                setTimeout(type, 1600);
            } else if (charIndex > 0) {
                charIndex--;
                setTimeout(type, 45);
            } else {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(type, 300);
            }
        };

        type();
    }
}

// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.getElementById('nav-links');

if (toggle && navLinks) {
    const setOpen = (isOpen) => {
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        navLinks.classList.toggle('open', isOpen);
    };

    toggle.addEventListener('click', () => {
        setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
    });
}

// Subtle border under the header once the page scrolls
const header = document.querySelector('.site-header');
const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Current year in footer
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
// Project filter
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        projectCards.forEach((card) => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.classList.toggle('hidden', !match);
        });
    });
});
// Dark mode toggle
const themeBtn = document.querySelector('.theme-toggle');
const root = document.documentElement;

const savedTheme = localStorage.getItem('theme');
if (savedTheme) root.setAttribute('data-theme', savedTheme);
themeBtn.textContent = root.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';

themeBtn.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
});