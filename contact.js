// Contact page JavaScript - Beginner style

// Function to validate email
function validateEmail(email) {
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Function to handle contact form submission
function handleContactForm(event) {
    event.preventDefault();

    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var message = document.getElementById('message').value.trim();
    var messageDiv = document.getElementById('contact-message');

    // Validate inputs
    if (!name || !email || !message) {
        messageDiv.innerHTML = '<p style="color: red;">Please fill in all fields.</p>';
        return;
    }

    if (!validateEmail(email)) {
        messageDiv.innerHTML = '<p style="color: red;">Please enter a valid email address.</p>';
        return;
    }

    if (message.length < 10) {
        messageDiv.innerHTML = '<p style="color: red;">Message must be at least 10 characters long.</p>';
        return;
    }

    // Save feedback to localStorage
    var feedback = {
        name: name,
        email: email,
        message: message,
        timestamp: new Date().toISOString()
    };

    var allFeedback = JSON.parse(localStorage.getItem('contact_feedback') || '[]');
    allFeedback.push(feedback);
    localStorage.setItem('contact_feedback', JSON.stringify(allFeedback));

    // Show success message
    messageDiv.innerHTML = '<p style="color: green;">Thank you for your message! We will get back to you soon.</p>';

    // Clear form
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';
}

// Function to toggle FAQ answers
function toggleFAQ(faqNumber) {
    var answer = document.getElementById('faq' + faqNumber);

    // Close all other FAQs
    for (var i = 1; i <= 4; i++) {
        if (i !== faqNumber) {
            var otherAnswer = document.getElementById('faq' + i);
            if (otherAnswer) {
                otherAnswer.style.display = 'none';
            }
        }
    }

    // Toggle current FAQ
    if (answer) {
        if (answer.style.display === 'none' || answer.style.display === '') {
            answer.style.display = 'block';
        } else {
            answer.style.display = 'none';
        }
    }
}

// Initialize when page loads
window.onload = function() {
    var form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', handleContactForm);
    }

    // Show number of saved feedback messages
    var savedFeedback = JSON.parse(localStorage.getItem('contact_feedback') || '[]');
    if (savedFeedback.length > 0) {
        console.log('Total feedback messages saved: ' + savedFeedback.length);
    }
};