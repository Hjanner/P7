/* ============================================
   PISTA 7 - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ---- Mobile Menu Toggle ---- */
    const menuToggle = document.querySelector('.p7-mobile-toggle');
    const mobileMenu = document.querySelector('.p7-mobile-menu');
    const mobileClose = document.querySelector('.p7-mobile-close');
    const mobileLinks = document.querySelectorAll('.p7-mobile-menu .p7-nav-link');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        });

        if (mobileClose) {
            mobileClose.addEventListener('click', () => {
                mobileMenu.classList.remove('is-open');
                document.body.style.overflow = '';
            });
        }

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('is-open');
                document.body.style.overflow = '';
            });
        });
    }

    /* ---- Active Nav Link on Scroll ---- */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.p7-nav-link');

    function updateActiveNav() {
        const scrollY = window.scrollY + 100;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    /* ---- Header: transparent on hero, solid on scroll ---- */
    const header = document.querySelector('.p7-header');

    function updateHeaderState() {
        if (window.scrollY > 80) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    }

    window.addEventListener('scroll', () => {
        updateActiveNav();
        updateHeaderState();
    }, { passive: true });

    updateHeaderState();

    /* ---- Smooth Scroll for Anchor Links ---- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

});
