// Main JavaScript file for Swapp-It Skills

// Sample data for demonstration
const sampleSkills = [
    {
        id: 1,
        title: "Web Development with React",
        description: "Learn modern web development with React, JavaScript, and CSS. I'll teach you from basics to building complete web applications. Perfect for beginners and intermediate learners.",
        category: "Technology",
        level: "Advanced",
        location: "New York, NY",
        duration: "2 hours",
        availability: "Weekends",
        requirements: "Looking to learn photography basics in exchange",
        teachingMode: "both",
        onlinePlatform: "Zoom",
        images: ["https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop"],
        teacher: "Sarah Johnson",
        rating: 4.8,
        createdAt: "2024-01-15"
    },
    {
        id: 2,
        title: "Guitar Lessons for Beginners",
        description: "Learn to play guitar from scratch! I'll teach you basic chords, strumming patterns, and your favorite songs. Bring your own guitar or I can recommend where to get one.",
        category: "Music & Performance",
        level: "Expert",
        location: "Los Angeles, CA",
        duration: "1 hour",
        availability: "Evenings and weekends",
        requirements: "Would love to learn cooking techniques",
        teachingMode: "in-person",
        onlinePlatform: "",
        images: ["https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop"],
        teacher: "Mike Rodriguez",
        rating: 4.9,
        createdAt: "2024-01-14"
    },
    {
        id: 3,
        title: "French Language Conversation",
        description: "Native French speaker offering conversation practice and grammar lessons. Perfect for improving your speaking confidence and pronunciation.",
        category: "Languages",
        level: "Expert",
        location: "Chicago, IL",
        duration: "1 hour",
        availability: "Flexible",
        requirements: "Happy to help - no exchange needed",
        teachingMode: "online",
        onlinePlatform: "Google Meet",
        images: ["https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop"],
        teacher: "Marie Dubois",
        rating: 5.0,
        createdAt: "2024-01-13"
    },
    {
        id: 4,
        title: "Digital Marketing & SEO",
        description: "Learn digital marketing strategies, SEO basics, and social media marketing. I'll share practical tips from my 8 years in the industry.",
        category: "Business & Finance",
        level: "Advanced",
        location: "Austin, TX",
        duration: "Multiple sessions",
        availability: "Weekends",
        requirements: "Looking to learn graphic design",
        teachingMode: "both",
        onlinePlatform: "Zoom",
        images: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop"],
        teacher: "David Chen",
        rating: 4.7,
        createdAt: "2024-01-12"
    }
];

const skillCategories = [
    "Technology", "Arts & Crafts", "Music & Performance", "Languages", "Cooking & Food",
    "Sports & Fitness", "Business & Finance", "Health & Wellness", "Academic Subjects", "Other"
];

// Initialize Lenis smooth scrolling
let lenis;

// User session management
let currentUser = null;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeLenis();
    initializeUserSession();
    initializeNavigation();
    initializeSearch();
    initializeImageUpload();
    loadRecentSkills();
    loadCategories();
    initializeAnimations();
});

// Initialize user session
function initializeUserSession() {
    try {
        // Check for existing session
        const session = JSON.parse(localStorage.getItem('userSession') || sessionStorage.getItem('userSession') || '{}');
        
        if (session.userId) {
            currentUser = session;
            updateNavigationForUser();
        } else {
            // Check if user is continuing as guest
            const isGuest = localStorage.getItem('isGuest') === 'true';
            if (isGuest) {
                currentUser = { isGuest: true, firstName: 'Guest' };
                updateNavigationForGuest();
            }
        }
    } catch (error) {
        console.error('Error initializing user session:', error);
    }
}

// Update navigation for logged-in user
function updateNavigationForUser() {
    const navbarNav = document.querySelector('.navbar-nav');
    if (navbarNav) {
        const userSection = navbarNav.querySelector('.navbar-nav:last-child');
        if (userSection) {
            userSection.innerHTML = `
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown">
                        <i class="fas fa-user me-1"></i>${currentUser.firstName}
                    </a>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item" href="profile.html"><i class="fas fa-user-circle me-2"></i>Profile</a></li>
                        <li><a class="dropdown-item" href="my-skills.html"><i class="fas fa-chalkboard-teacher me-2"></i>My Skills</a></li>
                        <li><a class="dropdown-item" href="messages.html"><i class="fas fa-envelope me-2"></i>Messages</a></li>
                        <li><hr class="dropdown-divider"></li>
                        <li><a class="dropdown-item" href="#" onclick="logout()"><i class="fas fa-sign-out-alt me-2"></i>Logout</a></li>
                    </ul>
                </li>
            `;
        }
    }
}

// Update navigation for guest user
function updateNavigationForGuest() {
    const navbarNav = document.querySelector('.navbar-nav');
    if (navbarNav) {
        const userSection = navbarNav.querySelector('.navbar-nav:last-child');
        if (userSection) {
            userSection.innerHTML = `
                <li class="nav-item">
                    <a class="nav-link" href="login.html">Login</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="register.html">Register</a>
                </li>
                <li class="nav-item">
                    <span class="nav-link text-muted">
                        <i class="fas fa-user me-1"></i>Guest
                    </span>
                </li>
            `;
        }
    }
}

// Logout function
function logout() {
    localStorage.removeItem('userSession');
    sessionStorage.removeItem('userSession');
    localStorage.removeItem('isGuest');
    currentUser = null;
    
    // Redirect to home page
    window.location.href = 'index.html';
}

// Initialize Lenis smooth scrolling
function initializeLenis() {
    if (typeof Lenis !== 'undefined') {
        lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Handle anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    lenis.scrollTo(target);
                }
            });
        });
    }
}

// Navigation functionality
function initializeNavigation() {
    // Mobile menu toggle
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });
    }
    
    // Active navigation highlighting
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath.split('/').pop() || 
            (currentPath === '/' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Handle fixed navbar on scroll
    const navbar = document.querySelector('.navbar');
    if (navbar && navbar.classList.contains('fixed-top')) {
        document.body.style.paddingTop = navbar.offsetHeight + 'px';
    }
}

// Search functionality
function initializeSearch() {
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');
    
    if (searchForm && searchInput) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = searchInput.value.trim();
            if (query) {
                // Store search query and redirect to browse page
                localStorage.setItem('searchQuery', query);
                window.location.href = 'browse.html';
            }
        });
    }
}

// Image upload functionality
function initializeImageUpload() {
    const imageInput = document.getElementById('imageInput');
    const imagePreview = document.getElementById('imagePreview');
    
    if (imageInput && imagePreview) {
        imageInput.addEventListener('change', function(e) {
            const files = e.target.files;
            imagePreview.innerHTML = '';
            
            for (let i = 0; i < Math.min(files.length, 5); i++) {
                const file = files[i];
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const container = document.createElement('div');
                        container.className = 'image-preview-container';
                        
                        const img = document.createElement('img');
                        img.src = e.target.result;
                        img.className = 'image-preview';
                        
                        const removeBtn = document.createElement('button');
                        removeBtn.className = 'image-preview-remove';
                        removeBtn.innerHTML = '×';
                        removeBtn.onclick = function() {
                            container.remove();
                        };
                        
                        container.appendChild(img);
                        container.appendChild(removeBtn);
                        imagePreview.appendChild(container);
                    };
                    reader.readAsDataURL(file);
                }
            }
        });
    }
}

// Load recent skills on home page
function loadRecentSkills() {
    const recentSkillsContainer = document.getElementById('recentSkills');
    if (recentSkillsContainer) {
        const recentSkills = sampleSkills.slice(0, 3);
        
        recentSkillsContainer.innerHTML = recentSkills.map(skill => `
            <div class="col-md-4" data-scroll data-scroll-speed="0.1">
                <div class="card h-100">
                    <img src="${skill.images[0]}" class="card-img-top" alt="${skill.title}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${skill.title}</h5>
                        <p class="text-muted mb-2">
                            <i class="fas fa-user me-1"></i>${skill.teacher} 
                            <span class="badge bg-success ms-2">${skill.level}</span>
                        </p>
                        <p class="card-text text-muted flex-grow-1">${skill.description.substring(0, 100)}...</p>
                        <div class="d-flex justify-content-between align-items-center mt-auto">
                            <span class="badge bg-primary">${skill.category}</span>
                            <div class="text-warning">
                                ${'★'.repeat(Math.floor(skill.rating))}
                                <small class="text-muted">(${skill.rating})</small>
                            </div>
                        </div>
                        <div class="mt-2">
                            <small class="text-muted">
                                <i class="fas fa-map-marker-alt me-1"></i>${skill.location}
                                <i class="fas fa-clock ms-2 me-1"></i>${skill.duration}
                                <i class="fas fa-${skill.teachingMode === 'online' ? 'video' : skill.teachingMode === 'both' ? 'globe' : 'user-friends'} ms-2 me-1"></i>${skill.teachingMode === 'online' ? 'Online' : skill.teachingMode === 'both' ? 'Both' : 'In-Person'}
                            </small>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Load categories
function loadCategories() {
    const categoriesContainer = document.getElementById('categories');
    if (categoriesContainer) {
        const categoryIcons = {
            'Technology': 'fas fa-laptop-code',
            'Arts & Crafts': 'fas fa-palette',
            'Music & Performance': 'fas fa-music',
            'Languages': 'fas fa-language',
            'Cooking & Food': 'fas fa-utensils',
            'Sports & Fitness': 'fas fa-dumbbell',
            'Business & Finance': 'fas fa-chart-line',
            'Health & Wellness': 'fas fa-heart',
            'Academic Subjects': 'fas fa-graduation-cap',
            'Other': 'fas fa-ellipsis-h'
        };

        categoriesContainer.innerHTML = skillCategories.map(category => `
            <div class="col-md-3 col-6" data-scroll data-scroll-speed="0.05">
                <a href="browse.html?category=${encodeURIComponent(category)}" class="text-decoration-none">
                    <div class="card text-center p-3 h-100">
                        <div class="card-body">
                            <i class="${categoryIcons[category] || 'fas fa-tag'} fa-2x text-primary mb-2"></i>
                            <h6 class="card-title">${category}</h6>
                        </div>
                    </div>
                </a>
            </div>
        `).join('');
    }
}

// Animation functionality
function initializeAnimations() {
    // Animate hero section
    const hero = document.querySelector('.hero-section');
    if (hero) {
        hero.classList.add('animated-fadeInUp');
    }
    // Animate all main sections on scroll
    const animatedSections = document.querySelectorAll('section, .page-header');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated-fadeInUp');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    animatedSections.forEach((section) => {
        section.style.opacity = '0';
        observer.observe(section);
    });
    // Animate cards with stagger
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, i) => {
        card.style.opacity = '0';
        setTimeout(() => {
            card.classList.add('animated-popIn');
            card.style.opacity = '1';
        }, 200 + i * 120);
    });
    // Animate buttons
    const buttons = document.querySelectorAll('.btn, .btn-lg');
    buttons.forEach((btn, i) => {
        btn.classList.add('animated-fadeInUp');
        btn.style.animationDelay = `${0.2 + i * 0.05}s`;
    });
}

// Utility functions
function showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alertContainer') || createAlertContainer();
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    alertContainer.appendChild(alert);
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.remove();
        }
    }, 5000);
}

function createAlertContainer() {
    const container = document.createElement('div');
    container.id = 'alertContainer';
    container.className = 'position-fixed top-0 end-0 p-3';
    container.style.zIndex = '1050';
    document.body.appendChild(container);
    return container;
}

// Local storage utilities
const storage = {
    set: function(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('Error saving to localStorage:', e);
        }
    },
    
    get: function(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.error('Error reading from localStorage:', e);
            return null;
        }
    },
    
    remove: function(key) {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.error('Error removing from localStorage:', e);
        }
    }
};

// Export for use in other scripts
window.SwappIt = {
    sampleSkills,
    skillCategories,
    showAlert,
    storage,
    lenis,
    currentUser,
    logout
}; 