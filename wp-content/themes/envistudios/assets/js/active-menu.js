/**
 * Active Menu Highlighting
 * Highlights navigation menu items based on scroll position and click events
 */

(function () {
    'use strict';

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initActiveMenu);
    } else {
        initActiveMenu();
    }

    function initActiveMenu() {
        // Get all navigation links (both desktop and mobile)
        const navLinks = document.querySelectorAll('.navbar a[href^="#"], .mobile-menu a[href^="#"]');

        if (navLinks.length === 0) return;

        // Get all sections that have IDs matching the nav links
        const sections = [];
        const sectionIds = [];

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href !== '#' && href !== '#!') {
                const sectionId = href.substring(1);
                const section = document.getElementById(sectionId);
                if (section && !sectionIds.includes(sectionId)) {
                    sections.push(section);
                    sectionIds.push(sectionId);
                }
            }
        });

        if (sections.length === 0) return;

        // Function to update active state
        function updateActiveMenu(activeId) {
            navLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href) {
                    const linkId = href.substring(1);

                    // Remove active class from all links
                    link.classList.remove('active');

                    // Add active class to matching links
                    if (linkId === activeId) {
                        link.classList.add('active');
                    }
                }
            });
        }

        // Use IntersectionObserver for better performance
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -70% 0px', // Trigger when section is in the middle of viewport
            threshold: 0
        };

        let currentActiveId = null;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.getAttribute('id');
                    if (sectionId && sectionId !== currentActiveId) {
                        currentActiveId = sectionId;
                        updateActiveMenu(sectionId);
                    }
                }
            });
        }, observerOptions);

        // Observe all sections
        sections.forEach(section => {
            observer.observe(section);
        });

        // Handle click events on nav links
        navLinks.forEach(link => {
            link.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href && href !== '#' && href !== '#!') {
                    const sectionId = href.substring(1);
                    // Update active state immediately on click
                    updateActiveMenu(sectionId);
                }
            });
        });

        // Set initial active state based on scroll position
        function setInitialActive() {
            const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;

            // If at the top of the page, activate the first section
            if (scrollPosition < 100) {
                if (sections.length > 0) {
                    const firstId = sections[0].getAttribute('id');
                    updateActiveMenu(firstId);
                }
                return;
            }

            // Find which section is currently in view
            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                const rect = section.getBoundingClientRect();
                const sectionTop = rect.top + window.pageYOffset;

                if (scrollPosition >= sectionTop - 100) {
                    const sectionId = section.getAttribute('id');
                    updateActiveMenu(sectionId);
                    break;
                }
            }
        }

        // Set initial active state
        setTimeout(setInitialActive, 100);
    }
})();
