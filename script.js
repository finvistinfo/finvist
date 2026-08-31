/**
 * FinVist Limited - Main Application Script
 * Clean Vanilla JS with Centralized Configuration System
 */

// ==========================================================================
// CONFIGURATION AREA
// Replace placeholder values below with your actual URLs.
// ==========================================================================
const FINVIST_CONFIG = {
    bookingUrl: "YOUR_GOOGLE_FORM_URL",

    social: {
        twitter: "https://x.com/FinVist",
        instagram: "https://www.instagram.com/finvist.info?igsi=MXNnMnNsc3V4MDNnMw=="
    }
};

document.addEventListener("DOMContentLoaded", () => {
    initLogoFallback();
    initNavigation();
    initBookingActions();
    initSocialLinks();
    initScrollAnimations();
});

/**
 * Helper function to ensure URLs are properly formatted with http/https
 */
function formatUrl(url) {
    if (!url) return '';
    let trimmed = url.trim();
    if (trimmed.startsWith('YOUR_') || trimmed === '' || trimmed === '#') return '';
    if (!/^https?:\/\//i.test(trimmed)) {
        trimmed = 'https://' + trimmed;
    }
    return trimmed;
}

/**
 * Handle fallback for logo.png gracefully
 */
function initLogoFallback() {
    const logos = [
        { img: document.getElementById('navLogo'), fallback: document.getElementById('logoFallback') },
        { img: document.getElementById('footerLogo'), fallback: document.getElementById('footerLogoFallback') }
    ];

    logos.forEach(({ img, fallback }) => {
        if (!img || !fallback) return;

        const triggerFallback = () => {
            img.classList.add('hidden');
            fallback.classList.add('visible');
        };

        img.onerror = triggerFallback;

        if (img.complete && img.naturalWidth === 0) {
            triggerFallback();
        }
    });
}

/**
 * Responsive Sticky Header & Mobile Drawer Control
 */
function initNavigation() {
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Header background on scroll
    const handleScroll = () => {
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Link Indicator
        let currentSection = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 140;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Mobile Panel Open & Close handlers
    const closeMenu = () => {
        if (!hamburger || !navMenu) return;
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    const openMenu = () => {
        if (!hamburger || !navMenu) return;
        hamburger.classList.add('active');
        navMenu.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    };

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navMenu.classList.contains('active');
            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Close mobile drawer on navigation link click
        navLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        // Close drawer when pressing Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                closeMenu();
            }
        });

        // Close drawer when clicking outside nav area
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && !header.contains(e.target)) {
                closeMenu();
            }
        });
    }
}

/**
 * Connect all Booking Buttons to FINVIST_CONFIG.bookingUrl
 */
function initBookingActions() {
    const bookingButtons = document.querySelectorAll('.btn-booking');

    bookingButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            const rawUrl = FINVIST_CONFIG.bookingUrl ? FINVIST_CONFIG.bookingUrl.trim() : '';
            const validUrl = formatUrl(rawUrl);

            if (!validUrl) {
                // Smooth scroll fallback to contact section if Google Form link hasn't been added yet
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                window.open(validUrl, '_blank', 'noopener,noreferrer');
            }
        });
    });
}

/**
 * Connect Social Media Icons to FINVIST_CONFIG.social
 */
function initSocialLinks() {
    const socialButtons = document.querySelectorAll('.social-icon-btn[data-social]');

    socialButtons.forEach(btn => {
        const platform = btn.getAttribute('data-social');

        // Hide or remove LinkedIn icons if present in HTML
        if (platform === 'linkedin') {
            btn.style.display = 'none';
            return;
        }

        const rawUrl = FINVIST_CONFIG.social ? FINVIST_CONFIG.social[platform] : null;
        const validUrl = formatUrl(rawUrl);

        if (validUrl) {
            btn.href = validUrl;
            btn.target = '_blank';
            btn.rel = 'noopener noreferrer';
            btn.onclick = null;
        } else {
            btn.href = '#contact';
            btn.removeAttribute('target');
            btn.removeAttribute('rel');
            btn.onclick = (e) => {
                if (btn.getAttribute('href') === '#contact') {
                    e.preventDefault();
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                        contactSection.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            };
        }
    });
}

/**
 * Scroll Reveal Animations (Intersection Observer with Fail-Safe Fallbacks)
 */
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal');

    // Immediate fallback if IntersectionObserver is not supported
    if (!('IntersectionObserver' in window)) {
        revealElements.forEach(el => el.classList.add('active'));
        return;
    }

    const observerOptions = {
        root: null,
        rootMargin: '50px 0px 50px 0px',
        threshold: 0.01
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // Backup safety check on window load to ensure all initial viewport elements show up
    window.addEventListener('load', () => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom >= 0) {
                el.classList.add('active');
            }
        });
    });
}
