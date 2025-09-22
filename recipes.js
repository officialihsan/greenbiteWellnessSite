// Recipes page JavaScript - Beginner style
var recipes = [
    {
        id: 1,
        name: "Avocado Toast",
        category: "Breakfast",
        image: "images/avocado-toast.png",
        description: "Healthy breakfast with whole grains",
        ingredients: ["2 slices whole grain bread", "1 ripe avocado", "Salt", "Pepper", "Lemon juice"],
        steps: ["Toast bread", "Mash avocado", "Spread on toast", "Season and serve"],
        nutrition: {calories: 250, protein: "6g", carbs: "30g", fat: "12g"}
    },
    {
        id: 2,
        name: "Quinoa Bowl",
        category: "Lunch",
        image: "images/quinoa-bowl.png",
        description: "Nutritious quinoa with vegetables",
        ingredients: ["1 cup quinoa", "Mixed vegetables", "Olive oil", "Herbs"],
        steps: ["Cook quinoa", "Steam vegetables", "Mix together", "Season and serve"],
        nutrition: {calories: 420, protein: "15g", carbs: "45g", fat: "18g"}
    },
    {
        id: 3,
        name: "Grilled Salmon",
        category: "Dinner",
        image: "images/grilled-salmon.png",
        description: "Omega-3 rich salmon fillet",
        ingredients: ["Salmon fillet", "Olive oil", "Lemon", "Herbs", "Salt"],
        steps: ["Season salmon", "Heat pan", "Cook 4-5 minutes per side", "Serve with lemon"],
        nutrition: {calories: 320, protein: "25g", carbs: "8g", fat: "20g"}
    },
    {
        id: 4,
        name: "Green Smoothie",
        category: "Breakfast",
        image: "images/green-smoothie.png",
        description: "Antioxidant-rich green smoothie",
        ingredients: ["Spinach", "Banana", "Berries", "Almond milk"],
        steps: ["Add ingredients to blender", "Blend until smooth", "Pour into glass", "Serve immediately"],
        nutrition: {calories: 280, protein: "8g", carbs: "45g", fat: "9g"}
    },
    {
        id: 5,
        name: "Greek Yogurt Parfait",
        category: "Breakfast",
        image: "images/yogurt-parfait.png",
        description: "Protein-rich breakfast with probiotics",
        ingredients: ["Greek yogurt", "Granola", "Mixed berries", "Honey"],
        steps: ["Layer yogurt in bowl", "Add berries and granola", "Drizzle with honey", "Serve chilled"],
        nutrition: {calories: 310, protein: "20g", carbs: "35g", fat: "8g"}
    },
    {
        id: 6,
        name: "Chicken Salad Wrap",
        category: "Lunch",
        image: "images/chicken-wrap.png",
        description: "High-protein wrap with fresh vegetables",
        ingredients: ["Whole wheat tortilla", "Grilled chicken", "Mixed greens", "Hummus"],
        steps: ["Spread hummus on tortilla", "Add chicken and vegetables", "Roll tightly", "Cut in half"],
        nutrition: {calories: 380, protein: "32g", carbs: "28g", fat: "14g"}
    },
    {
        id: 7,
        name: "Vegetable Stir Fry",
        category: "Dinner",
        image: "images/vegetable-stir-fry.png",
        description: "Colorful vegetables in savory sauce",
        ingredients: ["Mixed vegetables", "Soy sauce", "Ginger", "Garlic", "Sesame oil"],
        steps: ["Heat oil in wok", "Add vegetables", "Stir fry with sauce", "Serve over rice"],
        nutrition: {calories: 220, protein: "8g", carbs: "35g", fat: "6g"}
    },
    {
        id: 8,
        name: "Lentil Soup",
        category: "Dinner",
        image: "images/lentil-soup.png",
        description: "Hearty plant-based soup with fiber",
        ingredients: ["Red lentils", "Vegetable broth", "Carrots", "Onions", "Spices"],
        steps: ["Sauté vegetables", "Add lentils and broth", "Simmer 25 minutes", "Season and serve"],
        nutrition: {calories: 340, protein: "18g", carbs: "58g", fat: "3g"}
    }
];

// Function to display recipes
function displayRecipes(recipesToShow) {
    var grid = document.getElementById('recipe-grid');
    grid.innerHTML = '';

    for (var i = 0; i < recipesToShow.length; i++) {
        var recipe = recipesToShow[i];
        var card = document.createElement('div');
        card.className = 'recipe-card';
        card.onclick = function(id) {
            return function() { openModal(id); };
        }(recipe.id);

        card.innerHTML = 
            '<img src="' + recipe.image + '" alt="' + recipe.name + '">' +
            '<div class="recipe-card-content">' +
                '<h3>' + recipe.name + '</h3>' +
                '<p>' + recipe.description + '</p>' +
                '<span class="category-tag">' + recipe.category + '</span>' +
            '</div>';

        grid.appendChild(card);
    }
}

// Function to filter recipes
function filterRecipes() {
    var searchTerm = document.getElementById('search').value.toLowerCase();
    var categoryFilter = document.getElementById('category').value;

    var filtered = [];

    for (var i = 0; i < recipes.length; i++) {
        var recipe = recipes[i];
        var matchesSearch = recipe.name.toLowerCase().indexOf(searchTerm) !== -1 || 
                           recipe.description.toLowerCase().indexOf(searchTerm) !== -1;
        var matchesCategory = categoryFilter === '' || recipe.category === categoryFilter;

        if (matchesSearch && matchesCategory) {
            filtered.push(recipe);
        }
    }

    displayRecipes(filtered);
}

// Function to find recipe by ID
function findRecipeById(id) {
    for (var i = 0; i < recipes.length; i++) {
        if (recipes[i].id === id) {
            return recipes[i];
        }
    }
    return null;
}

// Function to open modal
function openModal(recipeId) {
    var recipe = findRecipeById(recipeId);
    if (!recipe) return;

    var modalBody = document.getElementById('modal-body');

    // Create ingredients list
    var ingredientsList = '';
    for (var i = 0; i < recipe.ingredients.length; i++) {
        ingredientsList += '<li>' + recipe.ingredients[i] + '</li>';
    }

    // Create steps list
    var stepsList = '';
    for (var i = 0; i < recipe.steps.length; i++) {
        stepsList += '<li>' + recipe.steps[i] + '</li>';
    }

    modalBody.innerHTML = 
        '<div class="modal-header">' +
            '<img src="' + recipe.image + '" alt="' + recipe.name + '" style="width: 200px; height: 150px; object-fit: cover; border-radius: 8px;">' +
            '<div>' +
                '<h2>' + recipe.name + '</h2>' +
                '<p>' + recipe.description + '</p>' +
            '</div>' +
        '</div>' +
        '<div class="modal-section">' +
            '<h3>Ingredients</h3>' +
            '<ul>' + ingredientsList + '</ul>' +
        '</div>' +
        '<div class="modal-section">' +
            '<h3>Steps</h3>' +
            '<ol>' + stepsList + '</ol>' +
        '</div>' +
        '<div class="modal-section">' +
            '<h3>Nutrition</h3>' +
            '<table style="width: 100%; border-collapse: collapse;">' +
                '<tr style="background: #22c55e; color: white;">' +
                    '<th style="padding: 10px; border: 1px solid #ddd;">Calories</th>' +
                    '<th style="padding: 10px; border: 1px solid #ddd;">Protein</th>' +
                    '<th style="padding: 10px; border: 1px solid #ddd;">Carbs</th>' +
                    '<th style="padding: 10px; border: 1px solid #ddd;">Fat</th>' +
                '</tr>' +
                '<tr>' +
                    '<td style="padding: 10px; border: 1px solid #ddd; text-align: center;">' + recipe.nutrition.calories + '</td>' +
                    '<td style="padding: 10px; border: 1px solid #ddd; text-align: center;">' + recipe.nutrition.protein + '</td>' +
                    '<td style="padding: 10px; border: 1px solid #ddd; text-align: center;">' + recipe.nutrition.carbs + '</td>' +
                    '<td style="padding: 10px; border: 1px solid #ddd; text-align: center;">' + recipe.nutrition.fat + '</td>' +
                '</tr>' +
            '</table>' +
        '</div>';

    document.getElementById('modal').style.display = 'flex';
}

// Function to close modal
function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// Initialize when page loads
window.onload = function() {
    displayRecipes(recipes);

    // Add event listeners
    document.getElementById('search').addEventListener('input', filterRecipes);
    document.getElementById('category').addEventListener('change', filterRecipes);

    // Close modal when clicking outside
    document.getElementById('modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
};