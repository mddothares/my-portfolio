document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // THEME MANAGEMENT (DARK / LIGHT)
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check localStorage or system preferences
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        htmlElement.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // ==========================================
    // SCROLL PROGRESS BAR
    // ==========================================
    const scrollProgress = document.getElementById('scroll-progress');
    
    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
            const progress = (window.pageYOffset / totalHeight) * 100;
            scrollProgress.style.width = `${progress}%`;
        }
    });

    // ==========================================
    // MOBILE NAVIGATION MENU
    // ==========================================
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target) && navMenu.classList.contains('active')) {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // ==========================================
    // ACTIVE NAVIGATION LINK ON SCROLL
    // ==========================================
    const sections = document.querySelectorAll('section');
    
    const navScrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-30% 0px -70% 0px' // Trigger active state when section is near middle of viewport
    });

    sections.forEach(section => {
        navScrollObserver.observe(section);
    });

    // ==========================================
    // EXPERIENCE TAB SWITCHER
    // ==========================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active classes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Add active to current button
            button.classList.add('active');
            
            // Show matching pane
            const tabId = button.getAttribute('data-tab');
            const targetPane = document.getElementById(`pane-${tabId}`);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    // ==========================================
    // SCROLL ANIMATIONS (INTERSECTION OBSERVER)
    // ==========================================
    const animationElements = document.querySelectorAll('.fade-in-section, .timeline-item');
    const skillProgressBars = document.querySelectorAll('.skill-progress');

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
                // If it's the skills section, animate progress bars
                if (entry.target.id === 'skills' || entry.target.contains(document.querySelector('.skills-grid'))) {
                    animateSkills();
                }
                
                observer.unobserve(entry.target); // Run animation once
            }
        });
    }, {
        threshold: 0.15
    });

    animationElements.forEach(element => {
        fadeObserver.observe(element);
    });

    // Function to trigger skill bar progress animation
    function animateSkills() {
        skillProgressBars.forEach(bar => {
            // Read target width set in CSS inline style of HTML
            const width = bar.style.width;
            bar.style.width = '0%';
            // Trigger reflow to restart animation
            void bar.offsetWidth;
            bar.style.width = width;
        });
    }

    // Force observing the skills section directly for reliability
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        fadeObserver.observe(skillsSection);
    }

    // ==========================================
    // DYNAMIC FOOTER YEAR
    // ==========================================
    const footerYear = document.getElementById('footer-year');
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    // ==========================================
    // CONTACT FORM CLIENT-SIDE HANDLING
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formSubmitBtn = document.getElementById('form-submit-btn');
    const btnText = formSubmitBtn.querySelector('.btn-text');
    const btnLoader = formSubmitBtn.querySelector('.btn-loader');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Form validation checks
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            if (!name || !email || !subject || !message) {
                showStatus('Please fill in all fields.', 'error');
                return;
            }

            // Show loading state
            formSubmitBtn.disabled = true;
            btnText.classList.add('hidden');
            btnLoader.classList.remove('hidden');
            formStatus.classList.add('hidden');

            // Simulate form submission to backend / email service (e.g. EmailJS, Formspree)
            setTimeout(() => {
                // Reset form and state
                contactForm.reset();
                formSubmitBtn.disabled = false;
                btnText.classList.remove('hidden');
                btnLoader.classList.add('hidden');

                // Show success status
                showStatus('Thank you! Your message has been sent successfully.', 'success');
            }, 1800);
        });
    }

    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = 'form-status ' + type;
        formStatus.classList.remove('hidden');
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formStatus.classList.add('hidden');
        }, 5000);
    }
});
