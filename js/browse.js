// Browse skills page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadSkills();
    initializeFilters();
    loadCategories();
});

// Load skills based on search and filters
function loadSkills() {
    const skillsGrid = document.getElementById('skillsGrid');
    const skillCount = document.getElementById('skillCount');
    const noSkills = document.getElementById('noSkills');
    
    if (!skillsGrid) return;
    
    // Get search query and filters
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('q') || localStorage.getItem('searchQuery') || '';
    const categoryFilter = urlParams.get('category') || '';
    const levelFilter = urlParams.get('level') || '';
    
    // Clear stored search query
    localStorage.removeItem('searchQuery');
    
    // Filter skills
    let filteredSkills = SwappIt.sampleSkills;
    
    if (searchQuery) {
        filteredSkills = filteredSkills.filter(skill => 
            skill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            skill.teacher.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }
    
    if (categoryFilter) {
        filteredSkills = filteredSkills.filter(skill => 
            skill.category === categoryFilter
        );
    }
    
    if (levelFilter) {
        filteredSkills = filteredSkills.filter(skill => 
            skill.level === levelFilter
        );
    }
    
    // Update skill count
    if (skillCount) {
        skillCount.textContent = `${filteredSkills.length} skills found`;
    }
    
    // Show/hide no skills message
    if (noSkills) {
        if (filteredSkills.length === 0) {
            noSkills.style.display = 'block';
            skillsGrid.innerHTML = '';
        } else {
            noSkills.style.display = 'none';
        }
    }
    
    // Display skills
    skillsGrid.innerHTML = filteredSkills.map(skill => `
        <div class="col-md-4 col-lg-3">
            <div class="card h-100">
                <img src="${skill.images[0]}" class="card-img-top" alt="${skill.title}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${skill.title}</h5>
                    <p class="text-muted mb-2">
                        <i class="fas fa-user me-1"></i>${skill.teacher} 
                        <span class="badge bg-success ms-2">${skill.level}</span>
                    </p>
                    <p class="card-text text-muted flex-grow-1">${skill.description.substring(0, 80)}...</p>
                    <div class="d-flex justify-content-between align-items-center mt-auto mb-2">
                        <span class="badge bg-primary">${skill.category}</span>
                        <div class="text-warning">
                            ${'★'.repeat(Math.floor(skill.rating))}
                            <small class="text-muted">(${skill.rating})</small>
                        </div>
                    </div>
                    <div class="mb-2">
                        <small class="text-muted">
                            <i class="fas fa-clock me-1"></i>${skill.duration}
                            <i class="fas fa-calendar ms-2 me-1"></i>${skill.availability}
                        </small>
                    </div>
                    <div class="mb-2">
                        <small class="text-muted">
                            <i class="fas fa-map-marker-alt me-1"></i>${skill.location}
                        </small>
                    </div>
                    <div class="mb-2">
                        <small class="text-muted">
                            <i class="fas fa-${getTeachingModeIcon(skill.teachingMode)} me-1"></i>
                            ${getTeachingModeText(skill.teachingMode)}
                            ${skill.onlinePlatform ? `(${skill.onlinePlatform})` : ''}
                        </small>
                    </div>
                    <button class="btn btn-outline-primary btn-sm mt-auto" onclick="contactTeacher('${skill.teacher}', '${skill.title}')">
                        <i class="fas fa-envelope me-1"></i>Contact Teacher
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Get teaching mode icon
function getTeachingModeIcon(mode) {
    switch(mode) {
        case 'online': return 'video';
        case 'both': return 'globe';
        default: return 'user-friends';
    }
}

// Get teaching mode text
function getTeachingModeText(mode) {
    switch(mode) {
        case 'online': return 'Online Only';
        case 'both': return 'In-Person & Online';
        default: return 'In-Person Only';
    }
}

// Contact teacher function
function contactTeacher(teacherName, skillTitle) {
    // Check if user is logged in or guest
    const currentUser = SwappIt.currentUser;
    
    if (!currentUser) {
        // Show login prompt
        if (confirm('You need to be logged in to contact teachers. Would you like to login or continue as guest?')) {
            if (confirm('Login or continue as guest?')) {
                window.location.href = 'login.html';
            } else {
                // Set guest mode
                localStorage.setItem('isGuest', 'true');
                SwappIt.currentUser = { isGuest: true, firstName: 'Guest' };
                showContactModal({ teacher: teacherName, title: skillTitle });
            }
        }
        return;
    }
    
    showContactModal({ teacher: teacherName, title: skillTitle });
}

// Show contact modal
function showContactModal(skill) {
    const modalHtml = `
        <div class="modal fade" id="contactModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Contact ${skill.teacher}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="mb-3">
                            <strong>Skill:</strong> ${skill.title}
                        </div>
                        <div class="mb-3">
                            <strong>Teacher:</strong> ${skill.teacher}
                        </div>
                        <div class="mb-3">
                            <label for="message" class="form-label">Your Message</label>
                            <textarea class="form-control" id="message" rows="4" placeholder="Hi ${skill.teacher}, I'm interested in learning ${skill.title}..."></textarea>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary" onclick="sendMessage()">
                            <i class="fas fa-paper-plane me-1"></i>Send Message
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if any
    const existingModal = document.getElementById('contactModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('contactModal'));
    modal.show();
}

// Send message function
function sendMessage() {
    const message = document.getElementById('message').value.trim();
    if (!message) {
        SwappIt.showAlert('Please enter a message.', 'warning');
        return;
    }
    
    // Simulate sending message
    SwappIt.showAlert('Message sent successfully! The teacher will contact you soon.', 'success');
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('contactModal'));
    modal.hide();
}

// Initialize filters
function initializeFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const levelFilter = document.getElementById('levelFilter');
    const searchInput = document.getElementById('searchInput');
    
    // Set filter values from URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoryFilterValue = urlParams.get('category');
    const levelFilterValue = urlParams.get('level');
    
    if (categoryFilter && categoryFilterValue) {
        categoryFilter.value = categoryFilterValue;
    }
    
    if (levelFilter && levelFilterValue) {
        levelFilter.value = levelFilterValue;
    }
    
    // Set search input value
    const searchQuery = urlParams.get('q') || localStorage.getItem('searchQuery');
    if (searchInput && searchQuery) {
        searchInput.value = searchQuery;
    }
    
    // Filter change handlers
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            updateFilters();
        });
    }
    
    if (levelFilter) {
        levelFilter.addEventListener('change', function() {
            updateFilters();
        });
    }
}

// Update filters
function updateFilters() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const levelFilter = document.getElementById('levelFilter').value;
    const searchInput = document.getElementById('searchInput').value;
    
    const currentUrl = new URL(window.location);
    
    // Update URL parameters
    if (categoryFilter) {
        currentUrl.searchParams.set('category', categoryFilter);
    } else {
        currentUrl.searchParams.delete('category');
    }
    
    if (levelFilter) {
        currentUrl.searchParams.set('level', levelFilter);
    } else {
        currentUrl.searchParams.delete('level');
    }
    
    if (searchInput) {
        currentUrl.searchParams.set('q', searchInput);
    } else {
        currentUrl.searchParams.delete('q');
    }
    
    window.location.href = currentUrl.toString();
}

// Load categories for the categories section
function loadCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (categoriesGrid) {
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

        categoriesGrid.innerHTML = SwappIt.skillCategories.map(category => `
            <div class="col-md-3 col-6">
                <a href="browse.html?category=${encodeURIComponent(category)}" class="text-decoration-none">
                    <div class="card text-center p-3">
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