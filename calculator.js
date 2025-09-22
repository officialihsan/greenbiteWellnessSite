// Calculator page JavaScript - Beginner style

// Function to calculate BMR using Mifflin-St Jeor Equation
function calculateBMR(age, gender, height, weight) {
    var bmr;
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    return bmr;
}

// Function to calculate TDEE
function calculateTDEE(bmr, activityLevel) {
    return bmr * activityLevel;
}

// Function to calculate macronutrients
function calculateMacros(tdee) {
    // 50% carbs, 20% protein, 30% fat
    var carbsCalories = tdee * 0.5;
    var proteinCalories = tdee * 0.2;
    var fatCalories = tdee * 0.3;

    // Convert to grams (4 cal/g for carbs and protein, 9 cal/g for fat)
    var carbsGrams = Math.round(carbsCalories / 4);
    var proteinGrams = Math.round(proteinCalories / 4);
    var fatGrams = Math.round(fatCalories / 9);

    return {
        carbs: carbsGrams,
        protein: proteinGrams,
        fat: fatGrams
    };
}

// Function to display results
function displayResults(bmr, tdee, macros) {
    var resultsDiv = document.getElementById('results');

    resultsDiv.innerHTML = 
        '<h3>Your Results</h3>' +
        '<div class="result-item">' +
            '<div class="result-value">' + Math.round(bmr) + '</div>' +
            '<div class="result-label">BMR (kcal/day)</div>' +
        '</div>' +
        '<div class="result-item">' +
            '<div class="result-value">' + Math.round(tdee) + '</div>' +
            '<div class="result-label">TDEE (kcal/day)</div>' +
        '</div>' +
        '<h4 style="margin-top: 2rem; color: #22c55e;">Daily Macronutrients</h4>' +
        '<div class="progress-bar">' +
            '<div class="progress-fill" style="width: 50%; background: #22c55e;">' +
                'Carbs: ' + macros.carbs + 'g (50%)' +
            '</div>' +
        '</div>' +
        '<div class="progress-bar">' +
            '<div class="progress-fill" style="width: 20%; background: #10b981;">' +
                'Protein: ' + macros.protein + 'g (20%)' +
            '</div>' +
        '</div>' +
        '<div class="progress-bar">' +
            '<div class="progress-fill" style="width: 30%; background: #f59e0b;">' +
                'Fat: ' + macros.fat + 'g (30%)' +
            '</div>' +
        '</div>';

    resultsDiv.style.display = 'block';
}

// Function to handle form submission
function handleCalculation(event) {
    event.preventDefault();

    var age = parseInt(document.getElementById('age').value);
    var gender = document.getElementById('gender').value;
    var height = parseInt(document.getElementById('height').value);
    var weight = parseFloat(document.getElementById('weight').value);
    var activity = parseFloat(document.getElementById('activity').value);

    // Validate inputs
    if (!age || !gender || !height || !weight || !activity) {
        alert('Please fill in all fields.');
        return;
    }

    // Calculate BMR and TDEE
    var bmr = calculateBMR(age, gender, height, weight);
    var tdee = calculateTDEE(bmr, activity);
    var macros = calculateMacros(tdee);

    // Display results
    displayResults(bmr, tdee, macros);

    // Save to localStorage
    var results = {
        age: age,
        gender: gender,
        height: height,
        weight: weight,
        activity: activity,
        bmr: bmr,
        tdee: tdee,
        macros: macros,
        date: new Date().toISOString()
    };
    localStorage.setItem('calculator_results', JSON.stringify(results));
}

// Initialize when page loads
window.onload = function() {
    var form = document.getElementById('calc-form');
    if (form) {
        form.addEventListener('submit', handleCalculation);
    }

    // Load previous results if available
    var savedResults = localStorage.getItem('calculator_results');
    if (savedResults) {
        var results = JSON.parse(savedResults);

        // Fill form with previous values
        document.getElementById('age').value = results.age;
        document.getElementById('gender').value = results.gender;
        document.getElementById('height').value = results.height;
        document.getElementById('weight').value = results.weight;
        document.getElementById('activity').value = results.activity;

        // Show previous results
        displayResults(results.bmr, results.tdee, results.macros);
    }
};