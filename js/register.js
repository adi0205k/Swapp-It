// Register page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeRegisterForm();
    initializePasswordToggles();
});

// Initialize register form
function initializeRegisterForm() {
    const registerForm = document.getElementById('registerForm');
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
}

// Handle register form submission
function handleRegister(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Creating Account...';
    submitButton.disabled = true;
    
    // Get form data
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const location = formData.get('location');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    const skills = formData.get('skills');
    const learning = formData.get('learning');
    const termsAgreement = formData.get('termsAgreement');
    const safetyAgreement = formData.get('safetyAgreement');
    
    // Validate required fields
    if (!firstName || !lastName || !email || !location || !password || !confirmPassword) {
        showAlert('Please fill in all required fields.', 'danger');
        resetSubmitButton(submitButton, originalText);
        return;
    }
    
    // Validate email format
    if (!isValidEmail(email)) {
        showAlert('Please enter a valid email address.', 'danger');
        resetSubmitButton(submitButton, originalText);
        return;
    }
    
    // Validate password length
    if (password.length < 8) {
        showAlert('Password must be at least 8 characters long.', 'danger');
        resetSubmitButton(submitButton, originalText);
        return;
    }
    
    // Validate password confirmation
    if (password !== confirmPassword) {
        showAlert('Passwords do not match. Please try again.', 'danger');
        resetSubmitButton(submitButton, originalText);
        return;
    }
    
    // Validate agreements
    if (!termsAgreement || !safetyAgreement) {
        showAlert('Please agree to the Terms of Service and Safety Guidelines.', 'danger');
        resetSubmitButton(submitButton, originalText);
        return;
    }
    
    // Simulate registration process
    setTimeout(() => {
        try {
            // Check if user already exists
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const existingUser = users.find(u => u.email === email);
            
            if (existingUser) {
                showAlert('An account with this email already exists. Please use a different email or try logging in.', 'danger');
                resetSubmitButton(submitButton, originalText);
                return;
            }
            
            // Create new user
            const newUser = {
                id: Date.now(),
                firstName: firstName,
                lastName: lastName,
                email: email,
                phone: phone || '',
                location: location,
                password: password, // In a real app, this would be hashed
                skills: skills || '',
                learning: learning || '',
                createdAt: new Date().toISOString(),
                isVerified: false
            };
            
            // Add user to storage
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            // Create user session
            const session = {
                userId: newUser.id,
                email: newUser.email,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                location: newUser.location,
                isGuest: false,
                loginTime: new Date().toISOString()
            };
            
            localStorage.setItem('userSession', JSON.stringify(session));
            
            showAlert('Account created successfully! Welcome to Swapp-It, ' + firstName + '!', 'success');
            
            // Redirect to home page after a short delay
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
            
        } catch (error) {
            console.error('Registration error:', error);
            showAlert('An error occurred during registration. Please try again.', 'danger');
            resetSubmitButton(submitButton, originalText);
        }
    }, 1000);
}

// Initialize password toggle functionality
function initializePasswordToggles() {
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        });
    }
    
    if (toggleConfirmPassword && confirmPasswordInput) {
        toggleConfirmPassword.addEventListener('click', function() {
            const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            confirmPasswordInput.setAttribute('type', type);
            
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        });
    }
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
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