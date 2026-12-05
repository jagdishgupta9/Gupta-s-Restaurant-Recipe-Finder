const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const resultsLabel = document.getElementById("resultsLabel");
const recipeGrid = document.getElementById("recipeGrid");

// Load Indian recipes when the page opens
window.addEventListener("DOMContentLoaded", function () {
    getIndianRecipes();
});

// Handle search form
searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query !== "") {
        searchRecipes(query);
    }
});
function getIndianRecipes() {
    resultsLabel.textContent = "Loading Indian recipes...";

    fetch("https://www.themealdb.com/api/json/v1/1/filter.php?a=Indian")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.meals) {
                const randomMeals = data.meals.slice();

                for (let i = randomMeals.length - 1; i > 0; i--) {
                    const randomIndex = Math.floor(Math.random() * (i + 1));
                    const meal = randomMeals[i];
                    randomMeals[i] = randomMeals[randomIndex];
                    randomMeals[randomIndex] = meal;
                }

                const selectedMeals = randomMeals.slice(0, 6);
                resultsLabel.textContent = "Showing " + selectedMeals.length + " random Indian recipes";
                displayRecipes(selectedMeals);
            } else {
                resultsLabel.textContent = "No recipes found.";
            }
        })
        .catch(function (error) {
            console.log(error);
            resultsLabel.textContent = "Error loading recipes.";
        });
}

function searchRecipes(query) {
    resultsLabel.textContent = "Searching for '" + query + "'...";
    recipeGrid.innerHTML = "";

    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=" + query)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.meals) {
                resultsLabel.textContent = "Found " + data.meals.length + " recipes for '" + query + "'";
                displayRecipes(data.meals);
            } else {
                resultsLabel.textContent = "No recipes found for '" + query + "'";
                recipeGrid.innerHTML = "<p>Nothing matched your search. Try something else.</p>";
            }
        })
        .catch(function (error) {
            console.log(error);
            resultsLabel.textContent = "Something went wrong.";
        });
}
function displayRecipes(meals) {
    recipeGrid.innerHTML = "";

    for (let i = 0; i < meals.length; i++) {
        const meal = meals[i];

        const card = document.createElement("div");
        card.className = "recipe-card";

        card.innerHTML =
            '<img src="' + meal.strMealThumb + '" alt="' + meal.strMeal + '">' +
            '<div class="recipe-info">' +
                '<h3>' + meal.strMeal + '</h3>' +
                '<p>' + (meal.strArea || "Indian") + '</p>'
            '</div>';

        recipeGrid.appendChild(card);
    }
}