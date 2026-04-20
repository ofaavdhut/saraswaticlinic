// ========================================
// SARASWATI CLINIC - JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // ========================================
    // MOBILE MENU TOGGLE
    // ========================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // ========================================
    // ACTIVE NAV LINK ON SCROLL
    // ========================================
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavOnScroll() {
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavOnScroll);
    
    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 70;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========================================
    // SCROLL REVEAL ANIMATION
    // ========================================
    const revealElements = document.querySelectorAll('.highlight-card, .service-card, .testimonial-card, .gallery-item, .contact-card, .mv-card');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        revealElements.forEach((element, index) => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                // Add staggered delay for cards in the same section
                const parent = element.parentElement;
                const siblings = Array.from(parent.children);
                const siblingIndex = siblings.indexOf(element);
                
                setTimeout(() => {
                    element.classList.add('reveal');
                    element.classList.add('active');
                }, siblingIndex * 100);
            }
        });
    };
    
    // Initial check
    revealOnScroll();
    // Check on scroll
    window.addEventListener('scroll', revealOnScroll);
    
    // ========================================
    // GALLERY LIGHTBOX
    // ========================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    
    const galleryData = [
        { title: 'Clinic Front' },
        { title: 'Reception' },
        { title: 'Consultation Room' },
        { title: 'Medical Records' },
        { title: 'Waiting Area' },
        { title: 'Equipment' }
    ];
    
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            lightbox.classList.add('active');
            lightboxCaption.textContent = galleryData[index].title;
            document.body.style.overflow = 'hidden';
        });
    });
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    lightboxClose.addEventListener('click', closeLightbox);
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
    
    // ========================================
    // CONTACT FORM HANDLING - Send to WhatsApp
    // ========================================
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;
        
        if (name && phone && message) {
            // Build WhatsApp message
            const whatsappMessage = `Hello Doctor,\n\nName: ${name}\nPhone: ${phone}\nMessage: ${message}\n\nI want to book an appointment at Saraswati Clinic`;
            
            // Encode message for URL
            const encodedMessage = encodeURIComponent(whatsappMessage);
            
            // WhatsApp number (without +)
            const whatsappNumber = '918975973998';
            
            // Open WhatsApp
            window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
            
            // Reset form
            contactForm.reset();
        }
    });
    
    // ========================================
    // FLOATING BUTTONS VISIBILITY
    // ========================================
    const fabContainer = document.querySelector('.fab-container');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            fabContainer.style.opacity = '1';
            fabContainer.style.visibility = 'visible';
        } else {
            fabContainer.style.opacity = '0';
            fabContainer.style.visibility = 'hidden';
        }
    });
    
    // Set initial state
    fabContainer.style.opacity = '0';
    fabContainer.style.visibility = 'hidden';
    fabContainer.style.transition = 'opacity 0.3s ease, visibility 0.3s ease';
    
    // ========================================
    // PHONE NUMBER LINK FIX
    // ========================================
    // Ensure all phone links work properly on mobile
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', function(e) {
            // Let default behavior work - it will dial on mobile
        });
    });
    
    // ========================================
    // HERO ANIMATION ON LOAD
    // ========================================
    const heroContent = document.querySelector('.hero-content');
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 100);
    
    // ========================================
    // COUNTER ANIMATION (For stats if added)
    // ========================================
    function animateCounter(element, target, duration) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(function() {
            start += increment;
            if (start >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + '+';
            }
        }, 16);
    }
    
    // Initialize counter animation when visible
    const badgeText = document.querySelector('.hero-badge span:last-child');
    if (badgeText) {
        // Static badge, no animation needed
    }
    
});

// ========================================
// ADDITIONAL UTILITY FUNCTIONS
// ========================================

// Lazy loading for images (if images are added later)
function lazyLoad() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Call lazy load
if ('IntersectionObserver' in window) {
    lazyLoad();
}

// ========================================
// PWA SUPPORT (OPTIONAL)
// ========================================
// Service worker registration could be added here

// ========================================
// END OF JAVASCRIPT
// ========================================