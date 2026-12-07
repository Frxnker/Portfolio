/*
 * The theme is applied by the inline script in <head> (before the first paint).
 * Jumps to sections are plain anchor links: CSS handles the smooth scroll and the navbar offset
 * (scroll-behavior and scroll-padding-top in style.css).
 */
document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Theme toggle
    // The choice is saved only when the user presses the button; until then the system preference applies
    const themeToggle = document.getElementById('theme-toggle');

    const updateThemeLabel = () => {
        const isLight = root.getAttribute('data-theme') === 'light';
        themeToggle.setAttribute('aria-label', isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
    };

    if (themeToggle) {
        updateThemeLabel();
        themeToggle.addEventListener('click', () => {
            const nextTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            if (nextTheme === 'light') {
                root.setAttribute('data-theme', 'light');
            } else {
                root.removeAttribute('data-theme');
            }
            try {
                localStorage.setItem('theme', nextTheme);
            } catch (e) {
                // Storage blocked (private mode): the theme still changes for this visit
            }
            updateThemeLabel();
        });
    }

    // Navbar background on scroll
    const navbar = document.getElementById('navbar');
    const updateNavbar = () => navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateNavbar(); // correct state if the page loads already scrolled
    window.addEventListener('scroll', updateNavbar, { passive: true });

    // Reveal on scroll
    const revealElements = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('revealed'));
    }

    // Typewriter effect
    // The first role is already in the HTML, so the effect starts by deleting it.
    // With reduced motion it stays as static text.
    const typewriterElement = document.getElementById('typewriter');
    const roles = [
        'Especialista en IT',
        'Desarrollador Web',
        'Administrador de Sistemas',
        'Apasionado del Hardware'
    ];

    if (typewriterElement && !prefersReducedMotion) {
        let roleIndex = 0;
        let charIndex = roles[0].length;
        let isDeleting = true;

        const type = () => {
            const currentRole = roles[roleIndex];
            charIndex += isDeleting ? -1 : 1;
            typewriterElement.textContent = currentRole.slice(0, charIndex);

            let delay = isDeleting ? 50 : 100;
            if (!isDeleting && charIndex === currentRole.length) {
                isDeleting = true;
                delay = 2000; // Pause at end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 500;
            }

            setTimeout(type, delay);
        };

        setTimeout(type, 2000);
    }

    // Mobile menu
    // While it is open, the page behind it is inert: Tab stays in the menu and screen readers ignore the rest
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navOverlay = document.getElementById('nav-overlay');
    const pageBehindMenu = [document.querySelector('main'), document.querySelector('footer')];
    const desktopNav = window.matchMedia('(min-width: 900px)');

    const isMenuOpen = () => navOverlay.classList.contains('active');

    const setMenuOpen = (open) => {
        navOverlay.classList.toggle('active', open);
        mobileMenuBtn.setAttribute('aria-expanded', String(open));
        pageBehindMenu.forEach(el => {
            if (el) el.inert = open;
        });
    };

    mobileMenuBtn.addEventListener('click', () => setMenuOpen(!isMenuOpen()));

    // Links in the menu, and the logo (visible above the menu), close it
    document.querySelectorAll('#nav-overlay a, #navbar .logo').forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen()) setMenuOpen(false);
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isMenuOpen()) {
            setMenuOpen(false);
            mobileMenuBtn.focus();
        }
    });

    // Close it if the window grows to desktop width while open (the menu button disappears there)
    desktopNav.addEventListener('change', (e) => {
        if (e.matches && isMenuOpen()) setMenuOpen(false);
    });

    // Form submission handled by Formspree SDK in index.html
});
