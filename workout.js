// Workout page JavaScript - Beginner style

var workouts = {
    arms: {
        none: ["Push-ups", "Tricep Dips", "Arm Circles", "Wall Push-ups"],
        dumbbells: ["Bicep Curls", "Tricep Extensions", "Shoulder Press", "Lateral Raises"]
    },
    legs: {
        none: ["Squats", "Lunges", "Calf Raises", "Wall Sits"],
        dumbbells: ["Goblet Squats", "Romanian Deadlifts", "Step-ups", "Weighted Lunges"]
    },
    "full body": {
        none: ["Burpees", "Mountain Climbers", "Jumping Jacks", "High Knees"],
        dumbbells: ["Thrusters", "Man Makers", "Dumbbell Swings", "Clean and Press"]
    }
};

var timerInterval = null;
var timeLeft = 30;

// Function to shuffle array
function shuffleArray(array) {
    var shuffled = array.slice();
    for (var i = shuffled.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = shuffled[i];
        shuffled[i] = shuffled[j];
        shuffled[j] = temp;
    }
    return shuffled;
}

// Function to generate workout
function generateWorkout(bodyPart, equipment) {
    var exercises = workouts[bodyPart][equipment];
    if (!exercises) return [];

    // Shuffle and pick 4 exercises
    var shuffled = shuffleArray(exercises);
    return shuffled.slice(0, 4);
}

// Function to display workout
function displayWorkout(exercises) {
    var resultsDiv = document.getElementById('workout-results');

    var exerciseList = '';
    for (var i = 0; i < exercises.length; i++) {
        exerciseList += '<li class="workout-item">' + exercises[i] + '</li>';
    }

    resultsDiv.innerHTML = 
        '<h3>Your Workout</h3>' +
        '<ul class="workout-list">' + exerciseList + '</ul>' +
        '<button onclick="showTimer()" style="margin-top: 1rem;">Start Exercise Timer</button>';

    resultsDiv.style.display = 'block';
}

// Function to show timer
function showTimer() {
    document.getElementById('timer-section').style.display = 'block';
    document.getElementById('timer').textContent = '30';
    timeLeft = 30;
}

// Function to start timer
function startTimer() {
    if (timerInterval) return;

    document.getElementById('start-timer').style.display = 'none';
    document.getElementById('stop-timer').style.display = 'inline-block';

    timerInterval = setInterval(function() {
        timeLeft--;
        document.getElementById('timer').textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            alert('Exercise complete!');
            document.getElementById('start-timer').style.display = 'inline-block';
            document.getElementById('stop-timer').style.display = 'none';
            timeLeft = 30;
            document.getElementById('timer').textContent = '30';
        }
    }, 1000);
}

// Function to stop timer
function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    document.getElementById('start-timer').style.display = 'inline-block';
    document.getElementById('stop-timer').style.display = 'none';
    timeLeft = 30;
    document.getElementById('timer').textContent = '30';
}

// Function to handle form submission
function handleWorkoutGeneration(event) {
    event.preventDefault();

    var bodyPart = document.getElementById('bodypart').value;
    var equipment = document.getElementById('equipment').value;

    if (!bodyPart || !equipment) {
        alert('Please select body part and equipment.');
        return;
    }

    var exercises = generateWorkout(bodyPart, equipment);

    if (exercises.length === 0) {
        alert('No exercises found for this combination.');
        return;
    }

    displayWorkout(exercises);

    // Save workout to localStorage
    var workoutData = {
        bodyPart: bodyPart,
        equipment: equipment,
        exercises: exercises,
        date: new Date().toISOString()
    };
    localStorage.setItem('last_workout', JSON.stringify(workoutData));
}

// Initialize when page loads
window.onload = function() {
    var form = document.getElementById('workout-form');
    if (form) {
        form.addEventListener('submit', handleWorkoutGeneration);
    }

    // Load last workout if available
    var lastWorkout = localStorage.getItem('last_workout');
    if (lastWorkout) {
        var workoutData = JSON.parse(lastWorkout);

        // Fill form with previous values
        document.getElementById('bodypart').value = workoutData.bodyPart;
        document.getElementById('equipment').value = workoutData.equipment;

        // Show previous workout
        displayWorkout(workoutData.exercises);
    }
};