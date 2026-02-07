// ==========================================
// DOM Elements
// ==========================================

const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const searchInput = document.getElementById('searchInput');
const subjectCards = document.querySelectorAll('.subject-card');
const backToTopBtn = document.getElementById('backToTop');
const navLinks = document.querySelectorAll('.nav-menu a');

// ==========================================
// Mobile Menu Toggle
// ==========================================

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar') && navMenu.classList.contains('active')) {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ==========================================
// Search Functionality
// ==========================================

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        
        subjectCards.forEach(card => {
            const title = card.querySelector('.card-title').textContent.toLowerCase();
            const subtitle = card.querySelector('.card-subtitle').textContent.toLowerCase();
            const subject = card.getAttribute('data-subject') || '';
            
            const matches = title.includes(searchTerm) || 
                          subtitle.includes(searchTerm) || 
                          subject.includes(searchTerm);
            
            if (matches || searchTerm === '') {
                card.style.display = '';
                card.style.animation = 'fadeInUp 0.4s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
        
        // Show "no results" message if no cards visible
        const visibleCards = Array.from(subjectCards).filter(card => card.style.display !== 'none');
        const sections = document.querySelectorAll('.subjects-section');
        
        sections.forEach(section => {
            const grid = section.querySelector('.subjects-grid');
            const cardsInSection = grid.querySelectorAll('.subject-card');
            const visibleInSection = Array.from(cardsInSection).filter(card => card.style.display !== 'none');
            
            // Remove existing "no results" message
            const existingMessage = section.querySelector('.no-results-message');
            if (existingMessage) {
                existingMessage.remove();
            }
            
            if (visibleInSection.length === 0 && searchTerm !== '') {
                const message = document.createElement('div');
                message.className = 'no-results-message';
                message.style.cssText = 'text-align: center; padding: 3rem; color: #64748b; font-size: 1.125rem;';
                message.innerHTML = `
                    <p style="font-size: 3rem; margin-bottom: 1rem;">🔍</p>
                    <p>No subjects found matching "<strong>${searchTerm}</strong>"</p>
                `;
                grid.appendChild(message);
            }
        });
    });
}

// ==========================================
// Smooth Scrolling
// ==========================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ==========================================
// Back to Top Button
// ==========================================

if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==========================================
// Scroll Animations (Intersection Observer)
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards
subjectCards.forEach(card => {
    observer.observe(card);
});

// Observe section headers
const sectionHeaders = document.querySelectorAll('.section-header');
sectionHeaders.forEach(header => {
    header.style.opacity = '0';
    header.style.transform = 'translateY(20px)';
    header.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(header);
});

// ==========================================
// Card Hover Effects Enhancement
// ==========================================

subjectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ==========================================
// Navbar Scroll Effect
// ==========================================

let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// ==========================================
// Active Link Highlighting
// ==========================================

function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.pageYOffset + 150;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightActiveSection);

// ==========================================
// Loading Animation
// ==========================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ==========================================
// Keyboard Navigation Enhancement
// ==========================================

document.addEventListener('keydown', (e) => {
    // ESC key to close mobile menu
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
});

// ==========================================
// Card Button Analytics (Optional)
// ==========================================

const cardButtons = document.querySelectorAll('.card-btn');
cardButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const subject = e.target.closest('.subject-card').getAttribute('data-subject');
        const resourceType = e.target.textContent.trim();
        
        // You can add analytics tracking here
        console.log(`Resource accessed: ${subject} - ${resourceType}`);
    });
});

// ==========================================
// Performance Optimization - Lazy Loading
// ==========================================

if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src; // Browser handles lazy loading natively
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ==========================================
// Service Worker Registration (Optional PWA)
// ==========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker for offline support
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}

// ==========================================
// Console Welcome Message
// ==========================================

console.log('%c🎓 G.H Raisoni FY B.Tech Resources', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with modern web technologies', 'color: #64748b; font-size: 14px;');
console.log('%cHTML • CSS • Vanilla JavaScript', 'color: #0ea5e9; font-size: 12px;');
