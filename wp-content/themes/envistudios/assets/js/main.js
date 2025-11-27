// --- 1. Text Splitting Function (Replaces SplitText plugin) ---
function splitTextToChars(element) {
    const text = element.textContent;
    let html = '';

    // Loop through each character
    text.split('').forEach(char => {
        // Wrap each character (and space) in a span
        // Use '&nbsp;' for spaces so display: inline-block doesn't break them
        const charContent = char === ' ' ? '&nbsp;' : char;
        html += `<span class="char">${charContent}</span>`;
    });

    element.innerHTML = html;
    // Make the element visible now that the characters are wrapped and ready for animation
    element.style.visibility = 'visible';
}

// --- 2. GSAP Animation Code ---

// Target the main title
const titleElement = document.getElementById('hero-title');

// Split the text first
splitTextToChars(titleElement);

// Get all the newly created character spans
const chars = titleElement.querySelectorAll('.char');

// Create a GSAP timeline for sequencing the animations
const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

// Animation 1: Staggered Character Reveal
tl.from(chars, {
    yPercent: 50, // Start 100% of its height below the line
    opacity: 0,
    duration: 0.4,
    stagger: 0.03 // Delay between each character's animation
})

    // Animation 2: Secondary Text Fade In
    // The "<" position parameter starts this animation at the same time as the previous one,
    // but we use "-=0.5" to make it start halfway through the character reveal.
    .from(".hero-subtitle", {
        opacity: 0,
        y: 20,
        duration: 0.6
    }, "-=0.5");

/**
 * ENVi Studios - Main JavaScript
 */

// Add JS class to body immediately
document.documentElement.classList.add('js');

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function () {

    // Initialize GSAP ScrollTrigger and Smooth Scroll
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Initialize GSAP Smooth Scroll
        initGSAPSmoothScroll();

        // Initialize scroll animations
        initScrollAnimations();
    } else {
        // Fallback: show all elements immediately if GSAP not available
        const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale');
        revealElements.forEach(el => {
            el.classList.add('is-visible');
        });
    }

    // Initialize other features
    initHeaderScroll();
    initScrollReveal();
    initSmoothScroll();
    initMobileMenu();
    initCounterAnimation();
    initContactForm();

});

/**
 * GSAP Smooth Scroll (using ScrollToPlugin)
 */
function initGSAPSmoothScroll() {
    // Register ScrollToPlugin if available
    if (typeof ScrollToPlugin !== 'undefined') {
        gsap.registerPlugin(ScrollToPlugin);
    }

    // Smooth scroll behavior is handled in initSmoothScroll function
    // This function is kept for future enhancements
}

/**
 * GSAP Scroll Animations
 */
function initScrollAnimations() {
    // Hero section animations - show immediately
    const heroTitle = document.querySelector('.hero-title');
    const heroDescription = document.querySelector('.hero-description');
    const heroCta = document.querySelector('.hero-cta');

    if (heroTitle) {
        gsap.from(heroTitle, {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power3.out'
        });
    }

    if (heroDescription) {
        gsap.from(heroDescription, {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.3,
            ease: 'power3.out'
        });
    }

    if (heroCta) {
        gsap.from(heroCta, {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.6,
            ease: 'power3.out'
        });
    }

    // Section headers animation - with visibility fix
    gsap.utils.toArray('.section-header').forEach(header => {
        // Make visible first
        gsap.set(header, { opacity: 1, visibility: 'visible' });

        gsap.from(header, {
            opacity: 0,
            y: 50,
            duration: 1,
            scrollTrigger: {
                trigger: header,
                start: 'top 80%',
                toggleActions: 'play none none none',
                onEnter: () => {
                    header.style.visibility = 'visible';
                    header.style.opacity = '1';
                }
            }
        });
    });

    // All scroll reveal elements
    gsap.utils.toArray('.scroll-reveal').forEach((el, index) => {
        gsap.set(el, { opacity: 1, visibility: 'visible' });
        gsap.from(el, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: index * 0.1,
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none',
                onEnter: () => {
                    el.style.visibility = 'visible';
                    el.style.opacity = '1';
                    el.classList.add('is-visible');
                }
            }
        });
    });

    // Left reveal
    gsap.utils.toArray('.scroll-reveal-left').forEach((el) => {
        gsap.set(el, { opacity: 1, visibility: 'visible' });
        gsap.from(el, {
            opacity: 0,
            x: -50,
            duration: 0.8,
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none',
                onEnter: () => {
                    el.style.visibility = 'visible';
                    el.style.opacity = '1';
                    el.classList.add('is-visible');
                }
            }
        });
    });

    // Right reveal
    gsap.utils.toArray('.scroll-reveal-right').forEach((el) => {
        gsap.set(el, { opacity: 1, visibility: 'visible' });
        gsap.from(el, {
            opacity: 0,
            x: 50,
            duration: 0.8,
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none',
                onEnter: () => {
                    el.style.visibility = 'visible';
                    el.style.opacity = '1';
                    el.classList.add('is-visible');
                }
            }
        });
    });

    // Stagger items
    gsap.utils.toArray('.stagger-item').forEach((item, index) => {
        gsap.set(item, { opacity: 1, visibility: 'visible' });
        gsap.from(item, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: index * 0.1,
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none none',
                onEnter: () => {
                    item.style.visibility = 'visible';
                    item.style.opacity = '1';
                }
            }
        });
    });

    // Portfolio items
    gsap.utils.toArray('.portfolio-item').forEach((item, index) => {
        gsap.set(item, { opacity: 1, visibility: 'visible' });
        gsap.from(item, {
            opacity: 0,
            scale: 0.9,
            duration: 0.8,
            delay: index * 0.1,
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none none',
                onEnter: () => {
                    item.style.visibility = 'visible';
                    item.style.opacity = '1';
                }
            }
        });
    });

    // Service cards
    gsap.utils.toArray('.service-card').forEach((card, index) => {
        gsap.set(card, { opacity: 1, visibility: 'visible' });
        gsap.from(card, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: index * 0.1,
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none',
                onEnter: () => {
                    card.style.visibility = 'visible';
                    card.style.opacity = '1';
                }
            }
        });
    });

    // Expertise cards
    gsap.utils.toArray('.expertise-card').forEach((card, index) => {
        gsap.set(card, { opacity: 1, visibility: 'visible' });
        gsap.from(card, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: index * 0.1,
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none',
                onEnter: () => {
                    card.style.visibility = 'visible';
                    card.style.opacity = '1';
                }
            }
        });
    });

    // About features
    gsap.utils.toArray('.feature-item').forEach((item, index) => {
        gsap.set(item, { opacity: 1, visibility: 'visible' });
        gsap.from(item, {
            opacity: 0,
            x: -30,
            duration: 0.8,
            delay: index * 0.15,
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none none',
                onEnter: () => {
                    item.style.visibility = 'visible';
                    item.style.opacity = '1';
                }
            }
        });
    });
}

/**
 * Header scroll effect
 */
function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // If near the top (< 30px), remove all classes
        if (currentScroll < 48) {
            header.classList.remove('scrolled', 'up');
            lastScroll = currentScroll;
            return;
        }

        // Scrolling DOWN
        if (currentScroll > lastScroll) {
            if (currentScroll > 200) {
                header.classList.add('scrolled');
            }
            header.classList.remove('up');
        }
        // Scrolling UP
        else {
            header.classList.add('up');
            // header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}


/**
 * Scroll reveal animations (fallback if GSAP not available)
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale');

    // If no elements, return
    if (revealElements.length === 0) return;

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optionally stop observing after it's visible
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        // Only observe if not already visible
        if (!element.classList.contains('is-visible')) {
            revealObserver.observe(element);
        }
    });

    // Fallback: show elements that are already in viewport
    revealElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
        if (isInViewport) {
            element.classList.add('is-visible');
        }
    });
}

/**
 * Smooth scroll for anchor links (GSAP powered)
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href === '#' || href === '#!') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);

            if (target && typeof gsap !== 'undefined' && typeof ScrollToPlugin !== 'undefined') {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                // Use GSAP ScrollToPlugin for smooth scroll
                gsap.to(window, {
                    duration: 1.5,
                    scrollTo: {
                        y: offsetPosition,
                        offsetY: headerOffset
                    },
                    ease: 'power2.inOut'
                });
            } else if (target) {
                // Fallback to native smooth scroll
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Mobile menu toggle
 */
function initMobileMenu() {
    const menuWrapper = document.querySelector('.mobile-menu-wrapper');
    if (!menuWrapper) return;

    const menuToggle = menuWrapper.querySelector('.mobile-menu-toggle');
    const mobileMenu = menuWrapper.querySelector('.mobile-menu');
    const closeButton = menuWrapper.querySelector('.mobile-menu-close');

    if (!(menuToggle && mobileMenu)) return;

    const setExpanded = (isExpanded) => {
        menuToggle.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
        mobileMenu.setAttribute('aria-hidden', isExpanded ? 'false' : 'true');
    };

    setExpanded(false);

    const closeMenu = () => {
        menuToggle.classList.remove('active');
        menuWrapper.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.classList.remove('mobile-menu-open');
        setExpanded(false);
    };

    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const shouldOpen = !menuWrapper.classList.contains('active');
        menuToggle.classList.toggle('active', shouldOpen);
        menuWrapper.classList.toggle('active', shouldOpen);
        mobileMenu.classList.toggle('active', shouldOpen);
        document.body.classList.toggle('mobile-menu-open', shouldOpen);
        setExpanded(shouldOpen);
    });

    document.addEventListener('click', (e) => {
        if (!menuWrapper.contains(e.target)) {
            closeMenu();
        }
    });

    const menuLinks = mobileMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    if (closeButton) {
        closeButton.addEventListener('click', (e) => {
            e.stopPropagation();
            closeMenu();
        });
    }
}

/**
 * Counter animation for stats
 */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;

                counter.classList.add('counted');

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };

                updateCounter();
            }
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

/**
 * Contact form handling
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = new FormData(this);
            const submitButton = this.querySelector('.form-submit');
            const originalText = submitButton.textContent;

            // Disable submit button
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';

            // Send AJAX request
            const ajaxUrl = typeof enviStudios !== 'undefined' ? enviStudios.ajaxUrl : '/wp-admin/admin-ajax.php';
            fetch(ajaxUrl, {
                method: 'POST',
                body: formData
            })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        submitButton.textContent = 'Message Sent!';
                        submitButton.style.background = '#10b981';
                        contactForm.reset();

                        setTimeout(() => {
                            submitButton.textContent = originalText;
                            submitButton.style.background = '';
                            submitButton.disabled = false;
                        }, 3000);
                    } else {
                        throw new Error(data.data?.message || 'Something went wrong');
                    }
                })
                .catch(error => {
                    submitButton.textContent = 'Error - Try Again';
                    submitButton.style.background = '#ef4444';

                    setTimeout(() => {
                        submitButton.textContent = originalText;
                        submitButton.style.background = '';
                        submitButton.disabled = false;
                    }, 3000);

                    console.error('Error:', error);
                });
        });
    }
}

/*  Expertise JS */
// Ensure GSAP and ScrollTrigger are loaded before running the script
gsap.registerPlugin(ScrollTrigger);

// Select all the cards
const cards = gsap.utils.toArray(".list-item");

cards.forEach((card, index) => {
    // Only cards 2 and up need an animation to cover the previous card.
    if (index === 0) return;

    // Get the previous card for reference
    const previousCard = cards[index - 1];

    // Create a timeline for the transition (when the current card covers the previous one)
    gsap.timeline({
        scrollTrigger: {
            trigger: card.parentElement, // The parent section is the scroll-space
            start: "top bottom", // Start the animation when the top of the section enters the bottom of the viewport
            end: "top top", // End the animation when the top of the section reaches the top of the viewport (i.e., when the card pins)
            scrub: true, // Smoothly link animation progress to scroll position
        }
    })
        // Animate the current card's Y position from off-screen to its final pinned position
        // We use YPercent for cleaner movement regardless of viewport height
        .from(card, {
            yPercent: 40, // Start 100% (one viewport height) below its final position
        }, 0) // Start at the beginning of the timeline

        // OPTIONAL: Add a subtle animation to the *previous* card as the new one covers it
        // This emphasizes the transition and shows GSAP control
        .to(previousCard, {
            scale: 0.85, // Shrink the previous card slightly
            opacity: 0.5,
        }, 0); // Start at the same time as the current card's movement

    // OPTIONAL: Bring the previous card back to normal when its *section* finally exits the viewport
    ScrollTrigger.create({
        trigger: card.parentElement,
        start: "bottom top", // When the bottom of the section leaves the viewport
        onEnterBack: () => gsap.to(previousCard, { scale: 1, opacity: 1, duration: 0.2 }),
        onLeave: () => gsap.to(previousCard, { scale: 0.85, opacity: 0.5, duration: 0.2 }),
    });
});

//  Expertise JS End


// Mouse custom cursor JS
(function initCustomCursor() {
    if (typeof window === 'undefined') return;

    // disable on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const cursor = document.getElementById('custom-cursor');
    if (!cursor) return;

    // enable hiding native cursor site-wide
    document.documentElement.classList.add('custom-cursor-enabled');

    const inner = cursor.querySelector('.cursor-inner');

    // target position (mouse), and displayed (current) position
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let posX = mouseX;
    let posY = mouseY;

    // smoothing factor: 0.1 = slow follow, 0.25 = tighter follow
    const lerpFactor = 0.16;

    // update mouse target on move
    document.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.opacity = '1';
    });

    // click expand animation
    document.addEventListener('mousedown', () => {
        cursor.classList.add('cursor--click');
    });
    document.addEventListener('mouseup', () => {
        cursor.classList.remove('cursor--click');
    });

    // hide cursor on elements with .non-hoverable (uses event delegation for nested)
    document.addEventListener('mouseover', e => {
        const elt = e.target.closest && e.target.closest('.non-hoverable');
        if (elt) {
            cursor.classList.add('cursor--hidden');
        } else {
            cursor.classList.remove('cursor--hidden');
        }
    });

    // show hover state for interactive elements (links/buttons)
    const interactiveSelector = 'a, button, input[type="button"], .hover-target';
    document.addEventListener('mouseover', e => {
        const hov = e.target.closest && e.target.closest(interactiveSelector);
        if (hov) {
            cursor.classList.add('cursor--hover');
        } else {
            cursor.classList.remove('cursor--hover');
        }
    });

    // if pointer leaves window, hide cursor
    window.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
    window.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
    });

    // main render loop
    function rafLoop() {
        // linear interpolation
        posX += (mouseX - posX) * lerpFactor;
        posY += (mouseY - posY) * lerpFactor;

        // update transform using translate3d for GPU accel
        cursor.style.transform = `translate3d(${posX}px, ${posY}px, 0) translate(-50%, -50%)`;

        requestAnimationFrame(rafLoop);
    }
    requestAnimationFrame(rafLoop);

    // Optional: expose a small API if you want to control it programmatically
    window.__customCursor = {
        show() { cursor.classList.remove('cursor--hidden'); cursor.style.opacity = '1'; },
        hide() { cursor.classList.add('cursor--hidden'); cursor.style.opacity = '0'; },
        setColor(hex) { inner.style.background = hex; }
    };
})();

// Mouse custom cursor JS End 


// Smooth scroll JS Main Content
document.addEventListener('DOMContentLoaded', () => {
    const content = document.querySelector('#main-content');

    // Set body height to the content height so native scrollbar works
    function setBodyHeight() {
        const contentHeight = content.getBoundingClientRect().height;
        document.body.style.height = contentHeight + 'px';
    }
    setBodyHeight();

    // Update on resize (debounced-ish)
    let resizeTimer;
    window.addEventListener('resize', () => {
        cancelAnimationFrame(resizeTimer);
        resizeTimer = requestAnimationFrame(() => {
            setBodyHeight();
            // If using ScrollTrigger, refresh it here:
            if (window.ScrollTrigger) {
                ScrollTrigger.refresh();
            }
        });
    });

    // lerp variables
    let current = -2000;
    let target = 0;
    const ease = 0.08; // adjust for speed: smaller = smoother/slower

    // update target on native scroll
    window.addEventListener('scroll', () => {
        target = window.scrollY || window.pageYOffset;
    }, { passive: true });

    // animation loop
    function raf() {
        // approach target
        current += (target - current) * ease;
        // small velocity threshold to avoid infinite tiny updates
        if (Math.abs(target - current) < 0.01) current = target;
        // apply transform (negative because we move content up)
        content.style.transform = `translate3d(0,${-current.toFixed(2)}px,0)`;

        // if you're using ScrollTrigger and want it to use our virtual scroller:
        // (We only need to call update manually if ScrollTrigger is using scrollerProxy — see below.)
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

});
// Smooth scroll JS End




// Testimonial JS 
(function() {
    'use strict';
    
    const wrapper = document.querySelector('.cards_stack_wrapper');
    if (!wrapper) return;

    // Get cards - use querySelectorAll for better compatibility
    const cards = wrapper.querySelectorAll('.card_item');
    if (cards.length === 0) return;

    // Check if we're on tablet or mobile device (max-width: 1023px)
    function isTabletOrMobile() {
        return window.innerWidth <= 1023 || window.matchMedia('(max-width: 1023px)').matches;
    }

    // Initialize slider on tablet and mobile
    function initMobileSlider() {
        // Check for jQuery and Slick
        if (typeof jQuery === 'undefined' || typeof jQuery.fn.slick === 'undefined') {
            return false;
        }
        
        const $ = jQuery;
        wrapper.classList.add('mobile-slider');
        
        // Reset any GSAP transforms and inline styles
        cards.forEach(card => {
            if (typeof gsap !== 'undefined' && gsap.set) {
                gsap.set(card, { clearProps: 'all' });
            }
            // Force reset positioning
            card.style.position = '';
            card.style.transform = '';
            card.style.opacity = '';
            card.style.visibility = '';
            card.style.display = '';
            card.style.left = '';
            card.style.top = '';
            card.style.right = '';
            card.style.bottom = '';
            card.style.zIndex = '';
        });
        
        // Check if already initialized
        if ($(wrapper).hasClass('slick-initialized')) {
            $(wrapper).slick('unslick');
        }
        
            // Initialize Slick slider
            $(wrapper).slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                autoplay: false,
                dots: false,
                arrows: true,
                infinite: true,
                speed: 500,
                fade: false,
                cssEase: 'ease-in-out',
                adaptiveHeight: true,
                prevArrow: '<button type="button" class="slick-prev" aria-label="Previous"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg></button>',
                nextArrow: '<button type="button" class="slick-next" aria-label="Next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></button>'
            });
        
        return true;
    }

    // Destroy slider and reinitialize card stack
    function destroySlider() {
        const $ = typeof jQuery !== 'undefined' ? jQuery : null;
        if ($ && typeof $.fn.slick !== 'undefined') {
            if ($(wrapper).hasClass('slick-initialized')) {
                $(wrapper).slick('unslick');
            }
            wrapper.classList.remove('mobile-slider');
        }
    }

    // Desktop card stack functionality
    function initCardStack() {
        if (typeof gsap === 'undefined' || !gsap) return;
        
        const numCards = cards.length;
        const animationDuration = 0.6;
        const easeType = "power3.out";
        let currentHoveredCard = null;

        // Function to generate a random number within a range
        function random(min, max) {
            return Math.random() * (max - min) + min;
        }

        // --- Configuration for UNARRANGED Default Stack ---
        const defaultXRange = 180;
        const defaultYRange = 100;
        const defaultRotationRange = 10;
        const defaultScaleRange = 0.05;

        // Function to set the NEW, UNARRANGED default state
        function setDefaultStack() {
            cards.forEach((card, i) => {
                gsap.to(card, {
                    x: random(-defaultXRange, defaultXRange),
                    y: random(-defaultYRange, defaultYRange),
                    rotation: random(-defaultRotationRange, defaultRotationRange),
                    scale: random(1 - defaultScaleRange, 1 + defaultScaleRange),
                    z: 0.01,
                    zIndex: 50 - i * 10,
                    duration: animationDuration,
                    ease: easeType,
                    overwrite: true
                });
            });
        }

        // --- Configuration for Hover State ---
        const hoveredCardOffsetZ = 100;
        const otherCardsSpreadX = 250;
        const otherCardsRotation = 10;

        // Function to handle the hover effect on a specific card
        function handleCardHover(hoveredCard) {
            if (currentHoveredCard === hoveredCard) return;
            currentHoveredCard = hoveredCard;

            const hoveredIndex = parseInt(hoveredCard.dataset.index);

            gsap.to(cards, {
                duration: animationDuration,
                ease: easeType,
                overwrite: true,
                x: (i) => {
                    if (i === hoveredIndex) {
                        return 0;
                    } else if (i < hoveredIndex) {
                        return (i - hoveredIndex) * otherCardsSpreadX - 50;
                    } else {
                        return (i - hoveredIndex) * otherCardsSpreadX + 50;
                    }
                },
                y: 0,
                z: (i) => i === hoveredIndex ? hoveredCardOffsetZ : -1,
                rotation: (i) => i === hoveredIndex ? 0 : (i < hoveredIndex ? -otherCardsRotation : otherCardsRotation),
                scale: (i) => i === hoveredIndex ? 1 : 0.9,
                zIndex: (i) => i === hoveredIndex ? 100 : (50 - i * 5),
                stagger: {
                    each: 0.03,
                    from: "center",
                    grid: [1, numCards]
                }
            });
        }

        // --- Event Listeners ---
        cards.forEach((card) => {
            card.addEventListener('mouseenter', () => handleCardHover(card));
        });

        // When mouse leaves the entire wrapper, revert to UNARRANGED default stack
        wrapper.addEventListener('mouseleave', () => {
            currentHoveredCard = null;
            setDefaultStack();
        });

        // Initial setup: display cards in their NEW, UNARRANGED default state
        setDefaultStack();
    }

    // Initialize based on screen size using jQuery ready
    if (typeof jQuery !== 'undefined') {
        jQuery(document).ready(function($) {
            if (isTabletOrMobile()) {
                // For mobile/tablet, initialize slider
                if (typeof $.fn.slick !== 'undefined') {
                    initMobileSlider();
                } else {
                    // Wait a bit for Slick to load
                    setTimeout(function() {
                        if (typeof $.fn.slick !== 'undefined') {
                            initMobileSlider();
                        }
                    }, 300);
                }
            } else {
                // Desktop - initialize card stack
                if (typeof gsap !== 'undefined') {
                    initCardStack();
                }
            }
        });
    } else {
        // Fallback if jQuery not available yet
        document.addEventListener('DOMContentLoaded', function() {
            if (isTabletOrMobile()) {
                window.addEventListener('load', function() {
                    if (typeof jQuery !== 'undefined' && typeof jQuery.fn.slick !== 'undefined') {
                        initMobileSlider();
                    }
                });
            } else {
                if (typeof gsap !== 'undefined') {
                    initCardStack();
                }
            }
        });
    }

    // Handle window resize
    let resizeTimer;
    let wasMobile = isTabletOrMobile();
    
    function handleResize() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            const nowMobile = isTabletOrMobile();
            // Only reinitialize if device type changed
            if (wasMobile !== nowMobile) {
                wasMobile = nowMobile;
                if (nowMobile) {
                    destroySlider();
                    if (typeof jQuery !== 'undefined') {
                        jQuery(function($) {
                            if (typeof $.fn.slick !== 'undefined') {
                                setTimeout(initMobileSlider, 100);
                            }
                        });
                    }
                } else {
                    destroySlider();
                    initCardStack();
                }
            }
        }, 250);
    }
    
    window.addEventListener('resize', handleResize);
})();

// Testimonial JS End

// Slick slider 

$(document).ready(function () {
    $('.your-class').slick({
        // Your desired options here, e.g.,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
    });
});