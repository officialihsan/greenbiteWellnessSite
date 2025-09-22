// Mindfulness page JavaScript - Beginner style

var breathingInterval = null;
var meditationTimer = null;
var currentSound = null;

// Function to start breathing exercise
function startBreathing() {
    var circle = document.getElementById('breathing-circle');
    var text = document.getElementById('breathing-text');
    var startBtn = document.getElementById('start-breathing');
    var stopBtn = document.getElementById('stop-breathing');

    var isInhaling = true;

    function breathingCycle() {
        if (isInhaling) {
            circle.className = 'breathing-circle inhale';
            text.textContent = 'Inhale';
        } else {
            circle.className = 'breathing-circle exhale';
            text.textContent = 'Exhale';
        }
        isInhaling = !isInhaling;
    }

    breathingInterval = setInterval(breathingCycle, 4000);
    breathingCycle();

    startBtn.style.display = 'none';
    stopBtn.style.display = 'inline-block';
}

// Function to stop breathing exercise
function stopBreathing() {
    if (breathingInterval) {
        clearInterval(breathingInterval);
        breathingInterval = null;
    }

    var circle = document.getElementById('breathing-circle');
    var text = document.getElementById('breathing-text');
    var startBtn = document.getElementById('start-breathing');
    var stopBtn = document.getElementById('stop-breathing');

    circle.className = 'breathing-circle';
    text.textContent = 'Breathe';

    startBtn.style.display = 'inline-block';
    stopBtn.style.display = 'none';
}

// Function to start meditation
function startMeditation() {
    var duration = parseInt(document.getElementById('timer-duration').value) * 60;
    var display = document.getElementById('timer-display');
    var startBtn = document.getElementById('start-timer');
    var stopBtn = document.getElementById('stop-timer');

    var timeLeft = duration;

    function updateTimer() {
        var minutes = Math.floor(timeLeft / 60);
        var seconds = timeLeft % 60;
        display.textContent = String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
    }

    updateTimer();

    meditationTimer = setInterval(function() {
        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            clearInterval(meditationTimer);
            meditationTimer = null;
            alert('Meditation session complete!');

            // Update progress
            updateProgress(parseInt(document.getElementById('timer-duration').value));

            startBtn.style.display = 'inline-block';
            stopBtn.style.display = 'none';
            display.textContent = '00:00';
        }
    }, 1000);

    startBtn.style.display = 'none';
    stopBtn.style.display = 'inline-block';
}

// Function to stop meditation
function stopMeditation() {
    if (meditationTimer) {
        clearInterval(meditationTimer);
        meditationTimer = null;
    }

    var display = document.getElementById('timer-display');
    var startBtn = document.getElementById('start-timer');
    var stopBtn = document.getElementById('stop-timer');

    display.textContent = '00:00';
    startBtn.style.display = 'inline-block';
    stopBtn.style.display = 'none';
}

// Function to play sound
function playSound(soundType) {
    // Remove active class from all buttons
    var soundBtns = document.querySelectorAll('.sound-btn');
    for (var i = 0; i < soundBtns.length; i++) {
        soundBtns[i].className = 'sound-btn';
    }

    // Add active class to clicked button
    var clickedBtn = event.target;
    clickedBtn.className = 'sound-btn active';

    currentSound = soundType;
    document.getElementById('sound-status').innerHTML = '<p>Playing ' + soundType + ' sounds...</p>';
}

// Function to stop all sounds
function stopSounds() {
    var soundBtns = document.querySelectorAll('.sound-btn');
    for (var i = 0; i < soundBtns.length; i++) {
        soundBtns[i].className = 'sound-btn';
    }

    currentSound = null;
    document.getElementById('sound-status').innerHTML = '<p>Sounds stopped.</p>';
}

// Function to update progress
function updateProgress(minutes) {
    var stats = JSON.parse(localStorage.getItem('meditation_stats') || '{"sessions": 0, "minutes": 0}');
    stats.sessions++;
    stats.minutes += minutes;
    localStorage.setItem('meditation_stats', JSON.stringify(stats));
    loadProgress();
}

// Function to load progress
function loadProgress() {
    var stats = JSON.parse(localStorage.getItem('meditation_stats') || '{"sessions": 0, "minutes": 0}');
    document.getElementById('total-sessions').textContent = stats.sessions;
    document.getElementById('total-minutes').textContent = stats.minutes;
}

// Function to clear progress
function clearProgress() {
    if (confirm('Are you sure you want to reset your progress?')) {
        localStorage.removeItem('meditation_stats');
        loadProgress();
    }
}

// Initialize when page loads
window.onload = function() {
    loadProgress();
};