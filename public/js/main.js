/*
    Volt — the reveal observer, the nav's scrolled state, and the mobile menu.

    Everything here is an enhancement: without JS the html.js class never
    lands, so the CSS reveal states don't apply and every section is simply
    visible. setUp(root) owns what lives inside <main>: it runs once on load
    and again after every instant navigation, for the swapped-in <main>; the
    nav and the menu bind once, since they persist across pages.
*/
(function () {
    'use strict';

    /* Reveal-on-scroll — each [data-reveal] fades and rises once. One observer
       serves the visit; tearDown drops the targets the old <main> took. */
    var observer = null;
    var watched = [];

    function setUp(root) {
        tearDown();

        var revealed = root.querySelectorAll('[data-reveal]');

        if ('IntersectionObserver' in window && revealed.length) {
            if (!observer) {
                observer = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            observer.unobserve(entry.target);
                        }
                    });
                }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
            }

            revealed.forEach(function (el) {
                observer.observe(el);
                watched.push(el);
            });
        } else {
            revealed.forEach(function (el) {
                el.classList.add('is-visible');
            });
        }
    }

    function tearDown() {
        if (!observer) return;
        watched = watched.filter(function (el) {
            if (el.isConnected && !el.classList.contains('is-visible')) return true;
            observer.unobserve(el);
            return false;
        });
    }

    /* Nav — a hairline and translucent canvas appear once the page scrolls. */
    var nav = document.querySelector('[data-nav]');

    function syncNav() {
        if (!nav) return;
        if (window.scrollY > 24) {
            nav.setAttribute('data-scrolled', '');
        } else {
            nav.removeAttribute('data-scrolled');
        }
    }

    syncNav();
    window.addEventListener('scroll', syncNav, { passive: true });

    /* Mobile menu — hamburger toggles the full-screen link poster. */
    var toggle = document.querySelector('[data-menu-toggle]');
    var menu = document.querySelector('[data-mobile-menu]');
    var iconOpen = document.querySelector('[data-menu-icon-open]');
    var iconClose = document.querySelector('[data-menu-icon-close]');

    function setMenu(open) {
        if (!toggle || !menu) return;
        menu.hidden = !open;
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        if (iconOpen) iconOpen.classList.toggle('hidden', open);
        if (iconClose) iconClose.classList.toggle('hidden', !open);
        document.documentElement.style.overflow = open ? 'hidden' : '';
    }

    if (toggle && menu) {
        toggle.addEventListener('click', function () {
            setMenu(menu.hidden);
        });

        menu.addEventListener('click', function (event) {
            if (event.target.closest('a')) setMenu(false);
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !menu.hidden) setMenu(false);
        });

        window.matchMedia('(min-width: 768px)').addEventListener('change', function (mq) {
            if (mq.matches) setMenu(false);
        });
    }

    setUp(document);

    /* A new page arrived in place: land on it with the menu closed. */
    document.addEventListener('instant:navigated', function (event) {
        if (toggle && menu && !menu.hidden) setMenu(false);
        setUp(event.detail.main);
    });
})();
