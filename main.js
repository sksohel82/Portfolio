// Main JavaScript functionality for Shaik Sohel's portfolio website

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
});

// Initialize all portfolio functionality
function initializePortfolio() {
    showLoader();
    setupSmoothScrolling();
    setupMobileMenu();
    loadProjects();
    loadExperience();
    loadSkills();
    loadContactInfo();
    setupTypingEffect();
    setupCodeEditor();
    setupScrollAnimations();
    setupNavbarHighlight();
    setupHoverEffects();
}

// Loader Animation
function showLoader() {
    const loader = document.getElementById('loader');
    
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, ANIMATION_SETTINGS.loaderDuration);
}

// Typing Effect for Hero Section
function setupTypingEffect() {
    const typingText = document.querySelector('.typing-text');
    if (!typingText) return;

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeText() {
        const currentText = TYPING_TEXTS[textIndex];
        
        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? ANIMATION_SETTINGS.deletingSpeed : ANIMATION_SETTINGS.typingSpeed;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % TYPING_TEXTS.length;
        }

        setTimeout(typeText, typeSpeed);
    }

    typeText();
}

// Load Projects Dynamically
function loadProjects() {
    const projectsGrid = document.querySelector('.projects-grid');
    if (!projectsGrid) return;

    projectsGrid.innerHTML = '';

    PROJECTS.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsGrid.appendChild(projectCard);
    });
}

// Create Project Card
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
        <div class="project-image">
            <img src="${project.image}" alt="${project.title}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDQwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjMWEwZjNmIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTAwIiBmaWxsPSIjOGI1Y2Y2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSIgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE4Ij5Qcm9qZWN0IEltYWdlPC90ZXh0Pgo8L3N2Zz4K'">
            <div class="project-overlay">
                <div class="project-links">
                    <a href="${project.demoUrl}" class="project-link" title="View Demo">
                        <i class="fas fa-external-link-alt"></i>
                    </a>
                    <a href="${project.githubUrl}" class="project-link" title="View Code">
                        <i class="fab fa-github"></i>
                    </a>
                </div>
            </div>
        </div>
        <div class="project-info">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tech">
                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
        </div>
    `;
    return card;
}

// Load Experience Timeline
function loadExperience() {
    const timeline = document.querySelector('.timeline');
    if (!timeline) return;

    timeline.innerHTML = '';

    EXPERIENCE.forEach((exp, index) => {
        const timelineItem = createTimelineItem(exp, index);
        timeline.appendChild(timelineItem);
    });
}

// Create Timeline Item
function createTimelineItem(experience, index) {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-content">
            <div class="timeline-date">${experience.startDate} - ${experience.endDate}</div>
            <h3>${experience.title}</h3>
            <h4>${experience.company}</h4>
            <p>${experience.description}</p>
            <div class="skills-learned">
                ${experience.skills.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
            </div>
        </div>
    `;
    return item;
}

// Load Skills Dynamically
function loadSkills() {
    const skillsGrid = document.querySelector('.skills-grid');
    if (!skillsGrid) return;

    skillsGrid.innerHTML = '';

    // Create skill categories
    Object.keys(SKILLS).forEach(categoryKey => {
        const category = SKILLS[categoryKey];
        const categoryName = categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1);
        
        const skillCategory = createSkillCategory(categoryName, category);
        skillsGrid.appendChild(skillCategory);
    });
}

// Create Skill Category
function createSkillCategory(categoryName, skills) {
    const category = document.createElement('div');
    category.className = 'skill-category';
    
    const categoryTitle = categoryName === 'Technical' ? 'Programming Languages' : 
                         categoryName === 'Tools' ? 'Tools & Technologies' : 
                         'Soft Skills';
    
    category.innerHTML = `
        <h3>${categoryTitle}</h3>
        <div class="skills-list">
            ${skills.map(skill => createSkillItem(skill)).join('')}
        </div>
    `;
    return category;
}

// Create Skill Item
function createSkillItem(skill) {
    return `
        <div class="skill-item" data-proficiency="${skill.proficiency}">
            <i class="${skill.icon}" style="color: ${skill.color}"></i>
            <span>${skill.name}</span>
            <div class="skill-progress">
                <div class="skill-progress-bar" style="width: ${skill.proficiency}%; background: ${skill.color}"></div>
            </div>
        </div>
    `;
}

// Load Contact Information
function loadContactInfo() {
    updateContactDetails();
    updateSocialLinks();
}

// Update Contact Details
function updateContactDetails() {
    const contactInfo = document.querySelector('.contact-info');
    if (!contactInfo) return;

    contactInfo.innerHTML = `
        <div class="contact-item">
            <i class="fas fa-envelope"></i>
            <div>
                <h3>Email</h3>
                <a href="mailto:${CONTACT_INFO.email}">${CONTACT_INFO.email}</a>
            </div>
        </div>
        <div class="contact-item">
            <i class="fas fa-phone"></i>
            <div>
                <h3>Phone</h3>
                <a href="tel:${CONTACT_INFO.phone}">${CONTACT_INFO.phone}</a>
            </div>
        </div>
        <div class="contact-item">
            <i class="fab fa-linkedin"></i>
            <div>
                <h3>LinkedIn</h3>
                <a href="${CONTACT_INFO.linkedin}" target="_blank">Connect with me</a>
            </div>
        </div>
    `;
}

// Update Social Links
function updateSocialLinks() {
    const socialLinks = document.querySelector('.social-links');
    if (!socialLinks) return;

    socialLinks.innerHTML = SOCIAL_LINKS.map(link => `
        <a href="${link.url}" class="social-link" title="${link.label}" ${link.url.startsWith('http') ? 'target="_blank"' : ''}>
            <i class="${link.icon}" style="color: ${link.color}"></i>
        </a>
    `).join('');
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                const navMenu = document.querySelector('.nav-menu');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                }
            }
        });
    });
}

// Mobile menu functionality
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
}

// Scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animate skill progress bars
                if (entry.target.classList.contains('skill-item')) {
                    const progressBar = entry.target.querySelector('.skill-progress-bar');
                    if (progressBar) {
                        setTimeout(() => {
                            progressBar.style.transform = 'scaleX(1)';
                        }, 200);
                    }
                }
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    const elementsToObserve = document.querySelectorAll('.project-card, .timeline-item, .skill-item, .contact-item');
    elementsToObserve.forEach(el => observer.observe(el));
}

// Update resume download link
function updateResumeLink() {
    const resumeBtn = document.querySelector('.resume-btn');
    if (resumeBtn && PERSONAL_INFO.resumeUrl) {
        resumeBtn.href = PERSONAL_INFO.resumeUrl;
    }
}

// Code Editor Typing Animation
function setupCodeEditor() {
    const codeEditor = document.getElementById('codeEditor');
    if (!codeEditor) return;

    let currentLine = 0;
    let currentChar = 0;
    let isTyping = false;

    function typeCodeLine() {
        if (currentLine >= CODE_EDITOR_CONTENT.length) {
            // All lines typed, remove cursor
            const cursor = codeEditor.querySelector('.typing-cursor-code');
            if (cursor) cursor.remove();
            return;
        }

        const line = CODE_EDITOR_CONTENT[currentLine];
        let lineElement = codeEditor.querySelector(`[data-line="${currentLine}"]`);
        
        if (!lineElement) {
            lineElement = document.createElement('div');
            lineElement.className = 'code-line';
            lineElement.setAttribute('data-line', currentLine);
            codeEditor.appendChild(lineElement);
        }

        if (currentChar === 0) {
            lineElement.classList.add('visible');
        }

        if (currentChar < line.length) {
            lineElement.textContent = line.substring(0, currentChar + 1);
            
            // Add cursor
            const cursor = document.createElement('span');
            cursor.className = 'typing-cursor-code';
            cursor.textContent = '|';
            lineElement.appendChild(cursor);
            
            currentChar++;
            setTimeout(typeCodeLine, ANIMATION_SETTINGS.codeTypingSpeed);
        } else {
            // Line complete, move to next
            const cursor = lineElement.querySelector('.typing-cursor-code');
            if (cursor) cursor.remove();
            
            currentLine++;
            currentChar = 0;
            setTimeout(typeCodeLine, ANIMATION_SETTINGS.codeLineDelay);
        }
    }

    // Start typing after loader finishes
    setTimeout(() => {
        typeCodeLine();
    }, ANIMATION_SETTINGS.loaderDuration + 500);
}

// Enhanced Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animate skill progress bars
                if (entry.target.classList.contains('skill-item')) {
                    const progressBar = entry.target.querySelector('.skill-progress-bar');
                    if (progressBar) {
                        setTimeout(() => {
                            progressBar.style.transform = 'scaleX(1)';
                        }, 200);
                    }
                }

                // Animate timeline items
                if (entry.target.classList.contains('timeline-item')) {
                    entry.target.style.animationDelay = '0.2s';
                }

                // Animate project cards
                if (entry.target.classList.contains('project-card')) {
                    const index = Array.from(entry.target.parentNode.children).indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    const elementsToObserve = document.querySelectorAll('.project-card, .timeline-item, .skill-item, .contact-item, .section-title');
    elementsToObserve.forEach(el => observer.observe(el));
}

// Navbar Highlight on Scroll
function setupNavbarHighlight() {
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    const sections = document.querySelectorAll('section[id]');

    function highlightNavbar() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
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

    window.addEventListener('scroll', highlightNavbar);
    highlightNavbar(); // Initial call
}

// Enhanced Hover Effects
function setupHoverEffects() {
    // Project card hover effects
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Button hover effects
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0)';
        });
    });

    // Social link hover effects
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateY(-3px) scale(1.1)';
        });
        
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize resume link on load
document.addEventListener('DOMContentLoaded', () => {
    updateResumeLink();
});
