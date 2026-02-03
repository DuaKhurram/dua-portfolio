// Enhanced Portfolio JavaScript for Dua Khurram

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Remove loading screen
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1500);

    // Initialize all components
    initNavigation();
    initThemeToggle();
    initSmoothScroll();
    initBackToTop();
    initAnimatedCounters();
    initProjectFilter();
    initAnimatedSkills();
    initSkillsChart();
    initReferencesSlider();
    initContactForm();
    initProjectModal();
    initParticles();
    initScrollAnimations();
    initResumeDownload();
});

// Navigation
function initNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.glass-nav');

    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (menuToggle) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active nav link
        updateActiveNavLink();
    });
}

// Theme Toggle
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme or prefer-color-scheme
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark.matches)) {
        document.body.classList.add('dark-theme');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            localStorage.setItem('theme', 'light');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    });
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                const menuToggle = document.querySelector('.menu-toggle');
                const navLinks = document.querySelector('.nav-links');
                if (menuToggle && menuToggle.classList.contains('active')) {
                    menuToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                }
                
                // Smooth scroll
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                updateActiveNavLink();
            }
        });
    });
}

// Update Active Navigation Link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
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

// Animated Counters
function initAnimatedCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;
                
                const updateCounter = () => {
                    if (current < target) {
                        current += increment;
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counter.textContent = '0';
        observer.observe(counter);
    });
}

// Project Filtering
function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            // Filter projects
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Animated Skills
function initAnimatedSkills() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.getAttribute('data-width');
                
                setTimeout(() => {
                    skillBar.style.width = `${width}%`;
                }, 300);
                
                observer.unobserve(skillBar);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => {
        bar.style.width = '0';
        observer.observe(bar);
    });
}

// Skills Chart
function initSkillsChart() {
    const ctx = document.getElementById('skillsChart');
    if (!ctx) return;
    
    const chart = new Chart(ctx.getContext('2d'), {
        type: 'radar',
        data: {
            labels: ['Web Development', 'C/C++ Programming', 'ASP.NET', 'Graphic Design', 'WordPress', 'MS Office', 'Team Collaboration', 'Project Management', 'Problem Solving'],
            datasets: [{
                label: 'Skill Level',
                data: [85, 80, 75, 70, 85, 90, 85, 75, 80],
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                borderColor: 'rgba(99, 102, 241, 1)',
                pointBackgroundColor: 'rgba(99, 102, 241, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(99, 102, 241, 1)',
                borderWidth: 2
            }]
        },
        options: {
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// References Slider
function initReferencesSlider() {
    const slides = document.querySelectorAll('.reference-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    let currentSlide = 0;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            let newIndex = currentSlide - 1;
            if (newIndex < 0) newIndex = slides.length - 1;
            showSlide(newIndex);
        });
        
        nextBtn.addEventListener('click', () => {
            let newIndex = currentSlide + 1;
            if (newIndex >= slides.length) newIndex = 0;
            showSlide(newIndex);
        });
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
    
    // Auto slide every 5 seconds
    setInterval(() => {
        let newIndex = currentSlide + 1;
        if (newIndex >= slides.length) newIndex = 0;
        showSlide(newIndex);
    }, 5000);
}

// Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            
            // Simulate form submission
            const submitBtn = this.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Show success message
                showNotification('Message sent successfully! Thank you for reaching out.', 'success');
                
                // Reset form
                this.reset();
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
}

// Project Modal
function initProjectModal() {
    const modal = document.getElementById('projectModal');
    const modalClose = modal.querySelector('.modal-close');
    const detailButtons = document.querySelectorAll('.project-detail-btn');
    
    // Project details data
    const projectDetails = {
        1: {
            title: "Bluetooth Controlled Car",
            date: "March 2024 - May 2024",
            description: "An IoT-based project involving hardware and software integration to create a remotely controlled vehicle using Bluetooth technology. The car can be controlled wirelessly via a mobile application with real-time response capabilities.",
            technologies: ["Arduino", "Bluetooth Module", "Mobile App Development", "C++", "IoT"],
            features: [
                "Wireless control via Bluetooth",
                "Real-time response system",
                "Mobile app interface",
                "Hardware-software integration",
                "Battery-powered operation"
            ],
            learning: "Gained hands-on experience with IoT devices, hardware programming, and wireless communication protocols. Enhanced problem-solving skills in hardware-software integration."
        },
        2: {
            title: "Luna Loom - Fashion E-commerce Website",
            date: "September 2024 - November 2024",
            description: "A fully responsive e-commerce platform for fashion retail with modern UI/UX design. Includes user authentication, product catalog, shopping cart, and secure payment integration.",
            technologies: ["HTML/CSS", "JavaScript", "Responsive Design", "UI/UX", "E-commerce"],
            features: [
                "Responsive design for all devices",
                "Modern UI/UX design principles",
                "Product filtering and search functionality",
                "Shopping cart system",
                "User-friendly navigation"
            ],
            learning: "Enhanced skills in front-end development, responsive design, and user experience. Learned to create intuitive interfaces for better user engagement."
        },
        3: {
            title: "Weather Application (ASP.NET)",
            date: "September 2024 - November 2024",
            description: "Real-time weather forecasting application built with ASP.NET framework integrating multiple weather API services. Provides accurate weather information with user-friendly interface.",
            technologies: ["ASP.NET", "C#", "API Integration", "Backend Development", "Web Services"],
            features: [
                "Real-time weather data",
                "Multiple location support",
                "Weather forecasting",
                "Responsive interface",
                "API integration"
            ],
            learning: "Developed backend skills with ASP.NET and C#. Learned API integration and data processing techniques for real-time applications."
        },
        4: {
            title: "Algorithm-Based Game Development",
            date: "December 2025",
            description: "Interactive game development project incorporating complex algorithms for game mechanics and AI behavior patterns. Focuses on efficient algorithm implementation for smooth gameplay.",
            technologies: ["C++", "Algorithms", "Game Development", "AI", "Data Structures"],
            features: [
                "Complex game algorithms",
                "AI behavior patterns",
                "Interactive gameplay",
                "Efficient data structures",
                "Performance optimization"
            ],
            learning: "Strengthened algorithm design and implementation skills. Learned to optimize code for performance and efficiency in game development."
        },
        5: {
            title: "Blood Bank Management System",
            date: "November 2025",
            description: "Comprehensive web-based system for blood bank management with database integration and real-time inventory tracking. Streamlines donor management and blood distribution.",
            technologies: ["Database Management", "Web Development", "System Design", "Full Stack", "Management System"],
            features: [
                "Donor database management",
                "Blood inventory tracking",
                "Request processing system",
                "Reporting and analytics",
                "User authentication"
            ],
            learning: "Gained experience in full-stack development and database design. Learned to create comprehensive management systems with proper data handling."
        }
    };
    
    detailButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            const projectId = index + 1;
            const project = projectDetails[projectId] || {
                title: "Project Details",
                date: "N/A",
                description: "Detailed information coming soon.",
                technologies: [],
                features: [],
                learning: ""
            };
            
            // Populate modal content
            modal.querySelector('.modal-body').innerHTML = `
                <h2>${project.title}</h2>
                <div class="modal-date">${project.date}</div>
                <div class="modal-section">
                    <h3>Description</h3>
                    <p>${project.description}</p>
                </div>
                <div class="modal-section">
                    <h3>Technologies Used</h3>
                    <div class="modal-tech">
                        ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>
                <div class="modal-section">
                    <h3>Key Features</h3>
                    <ul class="modal-features">
                        ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                <div class="modal-section">
                    <h3>Learning Outcomes</h3>
                    <p>${project.learning}</p>
                </div>
            `;
            
            // Show modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close modal
    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Particles Background
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(99, 102, 241, ${Math.random() * 0.3})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = '-10px';
        particle.style.pointerEvents = 'none';
        
        particlesContainer.appendChild(particle);
        
        // Animation
        const animation = particle.animate([
            { transform: 'translateY(0px)', opacity: 0 },
            { transform: `translateY(${window.innerHeight + 10}px)`, opacity: 0.5 },
            { transform: `translateY(${window.innerHeight + 10}px)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'linear'
        });
        
        animation.onfinish = () => {
            particle.remove();
        };
    }
    
    // Create particles at intervals
    setInterval(createParticle, 300);
    
    // Initial particles
    for (let i = 0; i < 20; i++) {
        setTimeout(createParticle, i * 100);
    }
}

// Scroll Animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate__animated');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const animation = element.getAttribute('data-animation') || 'fadeInUp';
                const delay = element.getAttribute('data-delay') || '0';
                
                setTimeout(() => {
                    element.classList.add(`animate__${animation}`);
                }, parseInt(delay));
                
                observer.unobserve(element);
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(element => {
        element.classList.remove('animate__animated');
        observer.observe(element);
    });
}

// Resume Download
function initResumeDownload() {
    const downloadBtn = document.getElementById('downloadResume');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Show loading state
            const originalHTML = downloadBtn.innerHTML;
            downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing...';
            downloadBtn.disabled = true;
            
            setTimeout(() => {
                // Create a downloadable portfolio content
                const portfolioContent = `
                    DUA KHURRAM
                    Computer Science Student & Web Developer
                    Karachi, Pakistan
                    +92 3313867897
                    duakhurramdk@gmail.com
                    
                    EDUCATION
                    Bachelor of Science in Computer Science (2024-2027)
                    Ziauddin University
                    Currently pursuing degree focusing on software development, 
                    web technologies, algorithms, data structures, and database management.
                    
                    Pre-Medical, Intermediate (2022-2023)
                    Metropolis Intermediate College for Girls
                    
                    Biology, Matriculation (2020-2021)
                    Metropolis Education System
                    
                    TECHNICAL PROFILE
                    Web Developer with hands-on experience in building responsive websites
                    and web applications. Strong foundation in front-end technologies and
                    growing expertise in full-stack development.
                    
                    PROJECTS
                    • Bluetooth Controlled Car (Mar-May 2024)
                      IoT project with hardware integration and wireless control
                    
                    • Luna Loom Fashion E-commerce Website (Sep-Nov 2024)
                      Full-featured responsive e-commerce platform with modern UI/UX
                    
                    • Weather Application (ASP.NET) (Sep-Nov 2024)
                      Real-time weather forecasting application with API integration
                    
                    • Algorithm-Based Game Development (Dec 2025)
                      Interactive game incorporating complex algorithms and AI behavior
                    
                    • Blood Bank Management System (Nov 2025)
                      Comprehensive web-based system with database integration
                    
                    TECHNICAL SKILLS
                    • Web Development (HTML/CSS, JavaScript, Responsive Design)
                    • Programming Languages (C, C++, ASP.NET basics)
                    • Graphic Design (Intermediate level)
                    • Microsoft Office Suite
                    • WordPress Development
                    • Database Management Basics
                    
                    SOFT SKILLS
                    • Problem Solving
                    • Team Collaboration
                    • Project Management
                    • Continuous Learning
                    • Attention to Detail
                    
                    CERTIFICATIONS
                    • C++ Programming - Simple Learn Skill Up (Nov 2024)
                    • Microsoft Excel - Great Learning Academy (Jun 2024)
                    • WordPress Development - Coursera & Great Learning (2024)
                    • Graphic Designing - Coursera (Jun 2024)
                    • Project Management Fundamentals - Alison (2025-2026)
                    
                    ACADEMIC FOCUS
                    • Software Engineering Principles
                    • Data Structures & Algorithms
                    • Web Technologies
                    • Database Management
                    • User Interface Design
                    
                    REFERENCES
                    • Amir Bashir (CFO, Habib Sugar Mills Ltd.) - 03008272005
                    • Shakil Ahmed (G.M Admin & Logistics) - 03009251294
                    • Mehboob Lilani (Manager Sugar Sales) - 03332358751
                    
                    LinkedIn: https://www.linkedin.com/in/dua-khurram-04273a314/
                    Portfolio: [Your Portfolio URL]
                    GitHub: [Your GitHub Profile URL]
                `;
                
                // Create and trigger download
                const blob = new Blob([portfolioContent], { type: 'text/plain' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'Dua_Khurram_Portfolio.txt';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
                
                // Reset button
                downloadBtn.innerHTML = originalHTML;
                downloadBtn.disabled = false;
                
                // Show success message
                showNotification('Portfolio downloaded successfully!', 'success');
            }, 1000);
        });
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles if not already added
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                border-left: 4px solid #4CAF50;
                border-radius: 8px;
                padding: 15px 20px;
                display: flex;
                align-items: center;
                gap: 15px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                z-index: 10000;
                transform: translateX(150%);
                transition: transform 0.3s ease;
                max-width: 400px;
            }
            .dark-theme .notification {
                background: var(--light-gray);
                color: var(--dark);
            }
            .notification.success { border-left-color: #4CAF50; }
            .notification.error { border-left-color: #f44336; }
            .notification.info { border-left-color: #2196F3; }
            .notification i { font-size: 1.2rem; }
            .notification.success i { color: #4CAF50; }
            .notification.error i { color: #f44336; }
            .notification.info i { color: #2196F3; }
            .notification-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #666;
                padding: 0;
                margin-left: auto;
            }
            .dark-theme .notification-close {
                color: var(--dark-light);
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(150%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Initialize on window load
window.addEventListener('load', function() {
    // Add any additional initialization that needs full page load
    // Update copyright year
    const yearElements = document.querySelectorAll('.footer-bottom p');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(element => {
        if (element.textContent.includes('2024')) {
            element.textContent = element.textContent.replace('2024', currentYear);
        }
    });
});