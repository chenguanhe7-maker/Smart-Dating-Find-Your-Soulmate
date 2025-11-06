// Navigation bar responsive functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Form validation
    initFormValidation();
    
    // Chat functionality initialization
    initChatFunctionality();
    
    // User matching functionality
    initMatchingSystem();
});

// Form validation functions
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
            }
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            showError(input, 'This field is required');
            isValid = false;
        } else {
            clearError(input);
            
            // Email validation
            if (input.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    showError(input, 'Please enter a valid email address');
                    isValid = false;
                }
            }
            
            // Password confirmation validation
            if (input.name === 'confirmPassword') {
                const password = form.querySelector('input[name="password"]');
                if (password && input.value !== password.value) {
                    showError(input, 'Passwords do not match');
                    isValid = false;
                }
            }
        }
    });
    
    return isValid;
}

function showError(input, message) {
    clearError(input);
    input.style.borderColor = '#e74c3c';
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.8em';
    errorDiv.style.marginTop = '5px';
    errorDiv.textContent = message;
    input.parentNode.appendChild(errorDiv);
}

function clearError(input) {
    input.style.borderColor = '';
    const existingError = input.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
}

// Chat functionality
function initChatFunctionality() {
    const chatInput = document.querySelector('.chat-input input');
    const sendButton = document.querySelector('.chat-input button');
    const messagesContainer = document.querySelector('.chat-messages');
    
    if (chatInput && sendButton && messagesContainer) {
        sendButton.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
        
        // Simulate some initial messages
        addMessage('received', 'Hello! Nice to meet you!');
        addMessage('sent', 'Hello! Nice to meet you too!');
        addMessage('received', 'What do you usually like to do?');
    }
}

function sendMessage() {
    const chatInput = document.querySelector('.chat-input input');
    const messagesContainer = document.querySelector('.chat-messages');
    
    if (chatInput.value.trim()) {
        addMessage('sent', chatInput.value);
        chatInput.value = '';
        
        // Simulate reply
        setTimeout(() => {
            const responses = [
                'That sounds interesting!',
                'I like that too!',
                'We can try it together!',
                'Glad we have common interests!'
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addMessage('received', randomResponse);
        }, 1000);
    }
}

function addMessage(type, text) {
    const messagesContainer = document.querySelector('.chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = text;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// User matching system
function initMatchingSystem() {
    const likeButtons = document.querySelectorAll('.like-btn');
    const dislikeButtons = document.querySelectorAll('.dislike-btn');
    
    likeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const userId = this.dataset.userId;
            handleMatchAction(userId, 'like');
        });
    });
    
    dislikeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const userId = this.dataset.userId;
            handleMatchAction(userId, 'dislike');
        });
    });
}

function handleMatchAction(userId, action) {
    // Simulate matching operation
    const userCard = document.querySelector(`[data-user-id="${userId}"]`).closest('.user-card');
    
    if (action === 'like') {
        userCard.style.transform = 'translateX(100%)';
        userCard.style.opacity = '0';
        
        setTimeout(() => {
            showMatchNotification('Match successful! You can start chatting now.');
        }, 300);
    } else {
        userCard.style.transform = 'translateX(-100%)';
        userCard.style.opacity = '0';
    }
    
    setTimeout(() => {
        userCard.remove();
        checkIfNoMoreUsers();
    }, 500);
}

function showMatchNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function checkIfNoMoreUsers() {
    const userCards = document.querySelectorAll('.user-card');
    if (userCards.length === 0) {
        const container = document.querySelector('.user-grid') || document.querySelector('.matching-container');
        const message = document.createElement('div');
        message.style.cssText = `
            text-align: center;
            padding: 60px 20px;
            font-size: 1.2em;
            color: #666;
        `;
        message.innerHTML = `
            <h3>No more users available for now</h3>
            <p>Check back later for new matching users</p>
            <a href="users.html" class="btn btn-primary" style="margin-top: 20px;">Browse All Users</a>
        `;
        container.appendChild(message);
    }
}

// Search and filter functionality
function initSearchFunctionality() {
    const searchInput = document.querySelector('.search-input');
    const filterSelects = document.querySelectorAll('.filter-select');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterUsers);
    }
    
    filterSelects.forEach(select => {
        select.addEventListener('change', filterUsers);
    });
}

function filterUsers() {
    const searchTerm = document.querySelector('.search-input')?.value.toLowerCase() || '';
    const ageFilter = document.querySelector('select[name="age"]')?.value || '';
    const genderFilter = document.querySelector('select[name="gender"]')?.value || '';
    const interestFilter = document.querySelector('select[name="interest"]')?.value || '';
    
    const userCards = document.querySelectorAll('.user-card');
    
    userCards.forEach(card => {
        const userName = card.querySelector('.user-info h3').textContent.toLowerCase();
        const userAge = card.dataset.age || '';
        const userGender = card.dataset.gender || '';
        const userInterests = card.dataset.interests || '';
        
        let matches = true;
        
        // Search term matching
        if (searchTerm && !userName.includes(searchTerm)) {
            matches = false;
        }
        
        // Age filter
        if (ageFilter && userAge !== ageFilter) {
            matches = false;
        }
        
        // Gender filter
        if (genderFilter && userGender !== genderFilter) {
            matches = false;
        }
        
        // Interest filter
        if (interestFilter && !userInterests.includes(interestFilter)) {
            matches = false;
        }
        
        card.style.display = matches ? 'block' : 'none';
    });
}

// Page load animation
window.addEventListener('load', function() {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Utility functions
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