// ===== Portfolio JavaScript =====

// Project Data
const projects = [
    {
        id: 1,
        title: "Certificate Verification System",
        description: "A secure web-based system for verifying academic and professional certificates using blockchain technology. Features QR code generation, tamper-proof records, and instant verification for employers and institutions.",
        image: "assets/images/project1.jpg",
        technologies: ["Java", "Spring Boot", "MySQL", "Blockchain", "QR Code"],
        github: "#",
        live: "#"
    },
    {
        id: 2,
        title: "Smart Learning Website",
        description: "An interactive e-learning platform with personalized learning paths, progress tracking, video lessons, quizzes, and discussion forums. Built with responsive design for seamless access across devices.",
        image: "assets/images/project2.jpg",
        technologies: ["Python", "Django", "PostgreSQL", "JavaScript", "Bootstrap"],
        github: "#",
        live: "#"
    },
    {
        id: 3,
        title: "Personal Portfolio Website",
        description: "A modern, responsive portfolio website showcasing projects, skills, and experience. Features smooth animations, and optimized performance. Built with Bootstrap 5 and vanilla JavaScript.",
        image: "assets/images/project3.jpg",
        technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5", "Bootstrap Icons"],
        github: "#",
        live: "#"
    },
    {
        id: 4,
        title: "Customer and Sales Management System",
        description: "A comprehensive CRM solution for managing customer relationships, sales pipelines, invoicing, and reporting. Includes role-based access, dashboard analytics, and automated email notifications.",
        image: "assets/images/project4.jpg",
        technologies: ["C#", "ASP.NET Core", "SQL Server", "Entity Framework", "Chart.js"],
        github: "#",
        live: "#"
    },
    {
        id: 5,
        title: "Expense Management System",
        description: "A personal finance tracker with expense categorization, budget planning, recurring transactions, visual reports, and data export. Features multi-currency support and secure data storage.",
        image: "assets/images/project5.jpg",
        technologies: ["Python", "Flask", "SQLite", "Chart.js", "Pandas"],
        github: "#",
        live: "#"
    },
    {
        id: 6,
        title: "Task Manager System",
        description: "A productivity application for task organization with project grouping, due dates, priority levels, collaboration features, and progress analytics. Supports drag-and-drop Kanban boards.",
        image: "assets/images/project6.jpg",
        technologies: ["Java", "Spring Boot", "MongoDB", "React", "Redux"],
        github: "#",
        live: "#"
    }
];

// DOM Elements
const projectsGrid = document.getElementById('projectsGrid');
const contactForm = document.getElementById('contactForm');
const navbar = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('.nav-link');

// ===== Project Rendering =====
function renderProjects() {
    if (!projectsGrid) return;
    
    projectsGrid.innerHTML = projects.map((project, index) => `
        <div class="col-lg-4 col-md-6" style="animation-delay: ${index * 100}ms">
            <div class="project-card animate-on-scroll">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}" loading="lazy" onerror="this.style.display='none'; this.parentElement.innerHTML += '<i class=\\"bi bi-file-earmark-code\\"></i>'">
                    <div class="project-overlay">
                        <div class="project-tech">
                            ${project.technologies.slice(0, 3).map(tech => `<span>${tech}</span>`).join('')}
                            ${project.technologies.length > 3 ? `<span>+${project.technologies.length - 3} more</span>` : ''}
                        </div>
                    </div>
                </div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-links">
                        <a href="${project.github}" class="project-link" target="_blank" rel="noopener noreferrer">
                            <i class="bi bi-github"></i> Code
                        </a>
                        <a href="${project.live}" class="project-link" target="_blank" rel="noopener noreferrer">
                            <i class="bi bi-box-arrow-up-right"></i> Live Demo
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Re-observe new elements for scroll animations
    observeElements();
}

// ===== Scroll Animations =====
function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// ===== Navbar Scroll Effect =====
function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        navbar.style.boxShadow = '0 4px 30px var(--shadow-medium)';
        navbar.style.padding = '0.5rem 0';
    } else {
        navbar.classList.remove('scrolled');
        navbar.style.boxShadow = '0 2px 20px var(--shadow-light)';
        navbar.style.padding = '1rem 0';
    }
}

// ===== Active Nav Link on Scroll =====
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===== Smooth Scroll for Anchor Links =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });
}

// ===== Contact Form Handling =====
function initContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
        
        // Simulate form submission (replace with actual backend integration)
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Show success message
        showToast('Message sent successfully!', 'success');
        contactForm.reset();
        
        // Restore button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    });
}

// ===== Toast Notification =====
function showToast(message, type = 'info') {
    // Remove existing toasts
    const existingToast = document.querySelector('.toast-container');
    if (existingToast) existingToast.remove();
    
    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    toastContainer.style.zIndex = '1080';
    
    const bgClass = type === 'success' ? 'bg-success' : type === 'error' ? 'bg-danger' : 'bg-info';
    
    toastContainer.innerHTML = `
        <div class="toast ${bgClass} text-white" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="toast-header ${bgClass} text-white border-0">
                <strong class="me-auto">${type === 'success' ? 'Success' : type === 'error' ? 'Error' : 'Info'}</strong>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
            <div class="toast-body">${message}</div>
        </div>
    `;
    
    document.body.appendChild(toastContainer);
    
    const toastElement = toastContainer.querySelector('.toast');
    const toast = new bootstrap.Toast(toastElement, { delay: 3000 });
    toast.show();
    
    // Clean up after hidden
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastContainer.remove();
    });
}

// ===== Parallax Effect for Hero =====
function handleParallax() {
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;
    
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;
    
    if (scrolled < window.innerHeight) {
        heroSection.style.transform = `translateY(${rate}px)`;
    }
}

// ===== Initialize Everything =====
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    initSmoothScroll();
    initContactForm();
    observeElements();
    
    // Add scroll listeners
    window.addEventListener('scroll', () => {
        handleNavbarScroll();
        updateActiveNavLink();
    }, { passive: true });
    
    // Initial check for active nav link
    updateActiveNavLink();
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll.animated {
            animation: fadeInUp 0.6s ease forwards;
        }
    `;
    document.head.appendChild(style);
});

// ===== Performance Optimization: Debounce =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll handlers
const debouncedNavbarScroll = debounce(handleNavbarScroll, 10);
const debouncedActiveNav = debounce(updateActiveNavLink, 10);

window.addEventListener('scroll', () => {
    debouncedNavbarScroll();
    debouncedActiveNav();
}, { passive: true });

// ===== Keyboard Navigation Support =====
document.addEventListener('keydown', (e) => {
    // Escape to close mobile menu
    if (e.key === 'Escape') {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
        }
    }
});

// ===== Lazy Loading Images =====
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', initLazyLoading);

// ===== Console Welcome Message =====
console.log(`
%c👋 Welcome to Afzal M's Portfolio!
%c
%cBuilt with: HTML5, CSS3, JavaScript, Bootstrap 5
%cFeatures: Responsive Design, Smooth Animations, Project Showcase
%cTheme: Professional Dark Navy & Coral
%c
%cContact: afzal200678@gmail.com | +91 63809 04453
`, 
'font-size: 20px; font-weight: bold; color: #1a1a2e;',
'font-size: 10px;',
'font-size: 14px; color: #6c757d;',
'font-size: 14px; color: #6c757d;',
'font-size: 14px; color: #e94560;',
'font-size: 10px;',
'font-size: 14px; color: #1a1a2e;'
);