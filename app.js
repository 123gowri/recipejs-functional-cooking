// Recipe data - Foundation for all 4 parts
const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 25,
        difficulty: "easy",
        description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
        category: "pasta",
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        time: 45,
        difficulty: "medium",
        description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
        category: "curry",
    },
    {
        id: 3,
        title: "Homemade Croissants",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience but deliver amazing results.",
        category: "baking",
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
        category: "salad",
    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
        category: "meat",
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        time: 20,
        difficulty: "easy",
        description: "Colorful mixed vegetables cooked quickly in a savory sauce.",
        category: "vegetarian",
    },
    {
        id: 7,
        title: "Pad Thai",
        time: 30,
        difficulty: "medium",
        description: "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.",
        category: "noodles",
    },
    {
        id: 8,
        title: "Margherita Pizza",
        time: 60,
        difficulty: "medium",
        description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
        category: "pizza",
    },
];
// State
let currentFilter = 'all';
let currentSort = 'none';
// DOM Selection
const recipeContainer = document.querySelector('#recipe-container');
console.log(recipeContainer);

const filterButtons = document.querySelectorAll('[data-filter]');
const sortButtons = document.querySelectorAll('[data-sort]');

// Create recipe card HTML
const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">
                    ${recipe.difficulty}
                </span>
            </div>
            <p>${recipe.description}</p>
        </div>
    `;
};

// Render recipes
const renderRecipes = (recipesToRender) => {
    const recipeCardsHTML = recipesToRender
        .map(createRecipeCard)
        .join('');

    recipeContainer.innerHTML = recipeCardsHTML;
};

// Initialize app
console.log('Total recipes:', recipes.length);
console.log('First recipe:', recipes[0]);

renderRecipes(recipes);

console.log('Rendering complete!');


const filterByDifficulty = (recipes, difficulty) =>
    recipes.filter(recipe => recipe.difficulty === difficulty);

const filterByTime = (recipes, maxTime) =>
    recipes.filter(recipe => recipe.time < maxTime);

const applyFilter = (recipes, filterType) => {
    switch (filterType) {
        case 'easy':
        case 'medium':
        case 'hard':
            return filterByDifficulty(recipes, filterType);
        case 'quick':
            return filterByTime(recipes, 30);
        default:
            return recipes;
    }
};

const sortByName = (recipes) =>
    [...recipes].sort((a, b) => a.title.localeCompare(b.title));

const sortByTime = (recipes) =>
    [...recipes].sort((a, b) => a.time - b.time);

const applySort = (recipes, sortType) => {
    switch (sortType) {
        case 'name':
            return sortByName(recipes);
        case 'time':
            return sortByTime(recipes);
        default:
            return recipes;
    }
};

const updateDisplay = () => {
    let result = recipes;

    result = applyFilter(result, currentFilter);
    result = applySort(result, currentSort);

    console.log(
        `Displaying ${result.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
    );

    renderRecipes(result);
};
const updateActiveButtons = () => {
    filterButtons.forEach(btn => {
        btn.classList.toggle(
            'active',
            btn.dataset.filter === currentFilter
        );
    });

    sortButtons.forEach(btn => {
        btn.classList.toggle(
            'active',
            btn.dataset.sort === currentSort
        );
    });
};

const handleFilterClick = (event) => {
    currentFilter = event.target.dataset.filter;
    updateActiveButtons();
    updateDisplay();
};

const handleSortClick = (event) => {
    currentSort = event.target.dataset.sort;
    updateActiveButtons();
    updateDisplay();
};

const setupEventListeners = () => {
    filterButtons.forEach(button =>
        button.addEventListener('click', handleFilterClick)
    );

    sortButtons.forEach(button =>
        button.addEventListener('click', handleSortClick)
    );
};

setupEventListeners();
updateDisplay();

const RecipeApp = (function () {
    console.log("RecipeApp initializing...");
    const searchInput = document.getElementById("searchInput");

    let searchQuery = "";

    const debounce = (fn, delay = 300) => {
        let timer;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), delay);
        };
    };

    const handleSearch = debounce((value) => {
        searchQuery = value.toLowerCase();
        renderRecipes();
    }, 300);

    searchInput.addEventListener("input", (e) => {
        handleSearch(e.target.value);
    });

    // ---------- DATA ----------
    const recipes = [
        {
            id: 1,
            title: "Pasta",
            difficulty: "Easy",
            ingredients: [
                "Pasta",
                "Salt",
                "Olive Oil",
                "Garlic",
                "Tomato Sauce"
            ],
            steps: [
                "Boil water",
                {
                    text: "Prepare sauce",
                    substeps: [
                        "Heat oil",
                        "Add garlic",
                        {
                            text: "Cook tomatoes",
                            substeps: ["Add tomatoes", "Simmer for 10 mins"]
                        }
                    ]
                },
                "Mix pasta and sauce",
                "Serve hot"
            ]
        },
        // 👉 Add remaining recipes
    ];

    // ---------- RECURSION ----------
    const renderSteps = (steps, level = 0) => {
        let html = "<ol class='step-level-" + level + "'>";

        steps.forEach(step => {
            if (typeof step === "string") {
                html += `<li>${step}</li>`;
            } else {
                html += `<li>${step.text}`;
                html += renderSteps(step.substeps, level + 1);
                html += `</li>`;
            }
        });

        html += "</ol>";
        return html;
    };

    // ---------- CARD ----------
    const createRecipeCard = (recipe) => {
        return `
      <div class="recipe-card">
        <h3>${recipe.title}</h3>

        <button class="toggle-btn"
          data-id="${recipe.id}"
          data-toggle="steps">
          Show Steps
        </button>

        <button class="toggle-btn"
          data-id="${recipe.id}"
          data-toggle="ingredients">
          Show Ingredients
        </button>

        <div class="steps-container" data-id="${recipe.id}">
          ${renderSteps(recipe.steps)}
        </div>

        <div class="ingredients-container" data-id="${recipe.id}">
          <ul>
            ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
    };




    // ---------- EVENT DELEGATION ----------
    const handleToggleClick = (e) => {
        if (!e.target.classList.contains("toggle-btn")) return;

        const id = e.target.dataset.id;
        const type = e.target.dataset.toggle;

        const container = document.querySelector(
            `.${type}-container[data-id="${id}"]`
        );

        container.classList.toggle("visible");

        e.target.textContent =
            container.classList.contains("visible")
                ? `Hide ${type}`
                : `Show ${type}`;
    };

    const setupEventListeners = () => {
        document
            .getElementById("recipe-container")
            .addEventListener("click", handleToggleClick);

        console.log("Event listeners attached!");
    };

    // ---------- PUBLIC API ----------
    const init = () => {
        renderRecipes();
        setupEventListeners();
        console.log("RecipeApp ready!");
    };

    return { init };
})();

RecipeApp.init();

const FAVORITES_KEY = "favoriteRecipes";
let favorites = new Set(JSON.parse(localStorage.getItem(FAVORITES_KEY)) || []);
const toggleFavorite = (id) => {
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
    renderRecipes();
};

<button class="favorite-btn" data-id="${recipe.id}">
    ${favorites.has(recipe.id) ? "❤️" : "🤍"}
</button>

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("favorite-btn")) {
        toggleFavorite(e.target.dataset.id);
    }
});
const favoritesOnlyCheckbox = document.getElementById("favoritesOnly");
let showFavoritesOnly = false;

favoritesOnlyCheckbox.addEventListener("change", (e) => {
    showFavoritesOnly = e.target.checked;
    renderRecipes();
});
const recipeCounter = document.getElementById("recipeCounter");

const updateCounter = (shown, total) => {
    recipeCounter.textContent = `Showing ${shown} of ${total} recipes`;
};

// ---------- RENDER ----------
const renderRecipe = () => {
    const container = document.getElementById("recipe-container");
    container.innerHTML = recipes.map(createRecipeCard).join("");
};
const renderRecipeii = () => {
    let filteredRecipes = [...recipes];

    // Search filter
    if (searchQuery) {
        filteredRecipes = filteredRecipes.filter(recipe =>
            recipe.title.toLowerCase().includes(searchQuery) ||
            recipe.ingredients.some(ing =>
                ing.toLowerCase().includes(searchQuery)
            )
        );
    }

    // Favorites-only filter
    if (showFavoritesOnly) {
        filteredRecipes = filteredRecipes.filter(recipe =>
            favorites.has(recipe.id)
        );
    }

    // Apply existing sort/filter logic here (unchanged)

    recipeContainer.innerHTML = "";

    filteredRecipes.forEach(recipe => {
        recipeContainer.appendChild(createRecipeCard(recipe));
    });

    updateCounter(filteredRecipes.length, recipes.length);
};


