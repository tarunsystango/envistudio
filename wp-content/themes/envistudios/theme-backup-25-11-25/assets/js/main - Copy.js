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
document.addEventListener('DOMContentLoaded', function() {
    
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
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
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
        anchor.addEventListener('click', function(e) {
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
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.navbar ul') || document.querySelector('.mobile-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
        
        // Close menu when clicking a link
        const menuLinks = navMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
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
        contactForm.addEventListener('submit', function(e) {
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



 gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    // Create the smoother
    const smoother = ScrollSmoother.create({
      wrapper: 'body',            // wrapper element (defaults to body)
      content: '.main-content', // the container that will be translated
      smooth: 1.2,                // how long (seconds) it takes to "catch up" to native scroll
      effects: true,              // enable data-speed, data-lag effects for parallax
      normalizeScroll: true       // normalizes native scroll to fixed viewport
    });

    // Anchor handling: ScrollSmoother automatically handles anchor links.
    // If you want to scroll to a selector programmatically:
    // smoother.scrollTo("#sec2"); // smooth scroll to section 2