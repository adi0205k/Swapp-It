// Create skill page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
});

// Initialize form functionality
function initializeForm() {
    const form = document.getElementById('createSkillForm');
    const imageInput = document.getElementById('imageInput');
    const imagePreview = document.getElementById('imagePreview');
    
    // Form submission handler
    if (form) {
        form.addEventListener('submit', handleFormSubmission);
    }
    
    // Image upload handler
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
                        removeBtn.onclick = function(e) {
                            e.preventDefault();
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

// Handle form submission
function handleFormSubmission(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sharing...';
    submitButton.disabled = true;
    
    // Get form data
    const title = formData.get('title');
    const description = formData.get('description');
    const category = formData.get('category');
    const level = formData.get('level');
    const location = formData.get('location');
    const duration = formData.get('duration');
    const availability = formData.get('availability');
    const requirements = formData.get('requirements');
    const teachingMode = formData.get('teachingMode');
    const onlinePlatform = formData.get('onlinePlatform');
    const safetyAgreement = formData.get('safetyAgreement');
    
    // Validate required fields
    if (!title || !description || !category || !level || !safetyAgreement) {
        showAlert('Please fill in all required fields and agree to safety guidelines.', 'danger');
        resetSubmitButton(submitButton, originalText);
        return;
    }
    
    // Validate teaching mode if selected
    if (teachingMode === 'online' && !onlinePlatform) {
        showAlert('Please select an online platform for online teaching.', 'danger');
        resetSubmitButton(submitButton, originalText);
        return;
    }
    
    // Simulate skill creation process
    setTimeout(() => {
        try {
            // Create skill object
            const skill = {
                id: Date.now(),
                title: title,
                description: description,
                category: category,
                level: level,
                location: location || 'Not specified',
                duration: duration || 'Flexible',
                availability: availability || 'Flexible',
                requirements: requirements || 'No specific requirements',
                teachingMode: teachingMode || 'in-person',
                onlinePlatform: onlinePlatform || '',
                images: getUploadedImages(),
                teacher: getCurrentUser() || 'Anonymous',
                rating: 0, // New skills start with no rating
                createdAt: new Date().toISOString().split('T')[0]
            };
            
            // Save to localStorage (simulating database save)
            let savedSkills = JSON.parse(localStorage.getItem('userSkills') || '[]');
            savedSkills.unshift(skill);
            localStorage.setItem('userSkills', JSON.stringify(savedSkills));
            
            // Show success message
            showAlert('Your skill has been shared successfully! Others can now find and contact you.', 'success');
            
            // Reset form after a short delay
            setTimeout(() => {
                form.reset();
                document.getElementById('imagePreview').innerHTML = '';
                resetSubmitButton(submitButton, originalText);
                
                // Optional: redirect to browse page
                if (confirm('Would you like to view all skills?')) {
                    window.location.href = 'browse.html';
                }
            }, 2000);
            
        } catch (error) {
            console.error('Error creating skill:', error);
            showAlert('There was an error sharing your skill. Please try again.', 'danger');
            resetSubmitButton(submitButton, originalText);
        }
    }, 1500); // Simulate network delay
}

// Get current user information
function getCurrentUser() {
    try {
        const session = JSON.parse(localStorage.getItem('userSession') || sessionStorage.getItem('userSession') || '{}');
        if (session.firstName && session.lastName) {
            return `${session.firstName} ${session.lastName}`;
        } else if (session.firstName) {
            return session.firstName;
        }
        return null;
    } catch (error) {
        return null;
    }
}

// Get uploaded images as base64 strings
function getUploadedImages() {
    const images = [];
    const imageElements = document.querySelectorAll('#imagePreview .image-preview');
    
    imageElements.forEach(img => {
        images.push(img.src);
    });
    
    // If no images uploaded, use a default placeholder
    if (images.length === 0) {
        images.push('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop');
    }
    
    return images;
}

// Reset submit button
function resetSubmitButton(button, originalText) {
    button.innerHTML = originalText;
    button.disabled = false;
}

// Show alert message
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

// Create alert container
function createAlertContainer() {
    const container = document.createElement('div');
    container.id = 'alertContainer';
    container.className = 'position-fixed top-0 end-0 p-3';
    container.style.zIndex = '1050';
    document.body.appendChild(container);
    return container;
} 