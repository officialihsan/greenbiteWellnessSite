// Home page JavaScript - Beginner style
var slogans = [
    "Eat well, Live well!",
    "Your wellness journey starts here.",
    "Small steps, big changes.",
    "Nourish your body, feed your soul."
];

var healthTips = {
    "2025-09-22": "Stay hydrated by drinking at least 8 glasses of water daily.",
    "2025-09-23": "Take a 20-minute walk to boost your energy.",
    "2025-09-24": "Include colorful vegetables in every meal.",
    "2025-09-25": "Practice deep breathing for 5 minutes daily.",
    "default": "Eat balanced meals and stay active!"
};

var currentSlogan = 0;

// Function to rotate slogans
function rotateSlogans() {
    var sloganElement = document.getElementById('slogan');
    if (sloganElement) {
        sloganElement.textContent = slogans[currentSlogan];
        currentSlogan = (currentSlogan + 1) % slogans.length;
    }
}

// Function to show health tip
function showHealthTip() {
    var today = new Date().toISOString().split('T')[0];
    var tipElement = document.getElementById('health-tip');
    if (tipElement) {
        var tip = healthTips[today] || healthTips.default;
        tipElement.textContent = tip;
    }
}

// Function to handle newsletter subscription
function handleNewsletter(event) {
    event.preventDefault();
    var email = document.getElementById('email').value;
    var messageDiv = document.getElementById('message');

    if (email) {
        // Save to localStorage like beginners do
        localStorage.setItem('newsletter_email', email);
        messageDiv.innerHTML = '<p style="color: green;">Thank you for subscribing!</p>';
        document.getElementById('email').value = '';
    } else {
        messageDiv.innerHTML = '<p style="color: red;">Please enter a valid email.</p>';
    }
}

// Initialize when page loads
window.onload = function() {
    // Start slogan rotation
    rotateSlogans();
    setInterval(rotateSlogans, 3000);

    // Show health tip
    showHealthTip();

    // Add newsletter form handler
    var form = document.getElementById('newsletter-form');
    if (form) {
        form.addEventListener('submit', handleNewsletter);
    }
};