document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Glass Navbar Scroll Effect ---
    const nav = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // --- 2. Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // --- 3. Form Submission Handling ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Thank you for your interest. Our wedding concierge will contact you shortly.");
            contactForm.reset();
        });
    }

    // --- 4. Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    };
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- 5. Floating Leaves/Flowers Decoration ---
    const dustContainer = document.getElementById('magic-dust');
    if (dustContainer) {
        for (let i = 0; i < 25; i++) {
            let particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Randomly assign a leaf or flower icon
            let isLeaf = Math.random() > 0.5;
            particle.innerHTML = isLeaf ? '<i class="fas fa-leaf"></i>' : '<i class="fab fa-pagelines"></i>';
            
            let size = Math.random() * 20 + 15; // Larger size for icons
            let posX = Math.random() * 100;
            let delay = Math.random() * 8;
            let duration = Math.random() * 15 + 15;
            
            particle.style.color = 'var(--accent-color)';
            particle.style.fontSize = `${size}px`;
            particle.style.left = `${posX}%`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.opacity = Math.random() * 0.4 + 0.3;
            
            particle.style.background = 'transparent';
            particle.style.boxShadow = 'none';
            
            dustContainer.appendChild(particle);
        }
    }
});

// --- 6. Security: Disable Inspect Element and Copying ---
// Disable right-click context menu
document.addEventListener('contextmenu', e => e.preventDefault());

// Disable keyboard shortcuts (F12, Ctrl+Shift+I, Ctrl+U, Ctrl+C, Ctrl+A, etc.)
document.addEventListener('keydown', e => {
    // Disable F12
    if(e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return false;
    }
    // Disable Ctrl+Shift+I, Ctrl+Shift+J
    if(e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.keyCode === 73 || e.keyCode === 74)) {
        e.preventDefault();
        return false;
    }
    // Disable Ctrl+U (View Source)
    if(e.ctrlKey && (e.key === 'U' || e.key === 'u' || e.keyCode === 85)) {
        e.preventDefault();
        return false;
    }
    // Disable Ctrl+C (Copy), Ctrl+A (Select All)
    if(e.ctrlKey && (e.key === 'C' || e.key === 'c' || e.key === 'A' || e.key === 'a' || e.keyCode === 67 || e.keyCode === 65)) {
        e.preventDefault();
        return false;
    }
});
