// Recipe data - Foundation for all 4 parts
const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 25,
        difficulty: "easy",
        description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
        category: "pasta"
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        time: 45,
        difficulty: "medium",
        description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
        category: "curry"
    },
    {
        id: 3,
        title: "Homemade Croissants",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience but deliver amazing results.",
        category: "baking"
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
        category: "salad"
    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
        category: "meat"
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        time: 20,
        difficulty: "easy",
        description: "Colorful mixed vegetables cooked quickly in a savory sauce.",
        category: "vegetarian"
    },
    {
        id: 7,
        title: "Pad Thai",
        time: 30,
        difficulty: "medium",
        description: "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.",
        category: "noodles"
    },
    {
        id: 8,
        title: "Margherita Pizza",
        time: 60,
        difficulty: "medium",
        description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
        category: "pizza"
    }
];

// ============================================
// STATE MANAGEMENT
// ============================================
let currentFilter = 'all';
let currentSort = 'none';

// ============================================
// DOM SELECTION
// ============================================
const recipeContainer = document.querySelector('#recipe-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortButtons = document.querySelectorAll('.sort-btn');

// ============================================
// PURE FILTER FUNCTIONS
// ============================================

/**
 * Filter recipes by difficulty level
 * @param {Array} recipes - Array of recipe objects
 * @param {String} filterType - 'easy', 'medium', 'hard', or 'all'
 * @returns {Array} - New array with filtered recipes
 */
const filterByDifficulty = (recipes, filterType) => {
    switch(filterType) {
        case 'easy':
            return recipes.filter(recipe => recipe.difficulty === 'easy');
        case 'medium':
            return recipes.filter(recipe => recipe.difficulty === 'medium');
        case 'hard':
            return recipes.filter(recipe => recipe.difficulty === 'hard');
        case 'all':
        default:
            return recipes;
    }
};

/**
 * Filter recipes by cooking time
 * @param {Array} recipes - Array of recipe objects
 * @param {Number} maxTime - Maximum cooking time in minutes
 * @returns {Array} - New array with recipes under maxTime
 */
const filterByTime = (recipes, maxTime) => {
    return recipes.filter(recipe => recipe.time < maxTime);
};

/**
 * Apply the appropriate filter based on current filter type
 * @param {Array} recipes - Array of recipe objects
 * @param {String} filterType - Type of filter to apply
 * @returns {Array} - Filtered recipes
 */
const applyFilter = (recipes, filterType) => {
    if (filterType === 'quick') {
        return filterByTime(recipes, 30);
    }
    return filterByDifficulty(recipes, filterType);
};

// ============================================
// PURE SORT FUNCTIONS
// ============================================

/**
 * Sort recipes alphabetically by title
 * @param {Array} recipes - Array of recipe objects
 * @returns {Array} - New sorted array
 */
const sortByName = (recipes) => {
    return [...recipes].sort((a, b) => a.title.localeCompare(b.title));
};

/**
 * Sort recipes by cooking time (fastest first)
 * @param {Array} recipes - Array of recipe objects
 * @returns {Array} - New sorted array
 */
const sortByTime = (recipes) => {
    return [...recipes].sort((a, b) => a.time - b.time);
};

/**
 * Apply the appropriate sort based on current sort type
 * @param {Array} recipes - Array of recipe objects
 * @param {String} sortType - Type of sort to apply ('none', 'name', 'time')
 * @returns {Array} - Sorted recipes
 */
const applySort = (recipes, sortType) => {
    switch(sortType) {
        case 'name':
            return sortByName(recipes);
        case 'time':
            return sortByTime(recipes);
        case 'none':
        default:
            return recipes;
    }
};

// ============================================
// UI UPDATE FUNCTIONS
// ============================================

// ============================================
// VIEW/RENDER FUNCTIONS
// ============================================

/**
 * Create HTML for one recipe card
 * @param {Object} recipe - Recipe object
 * @returns {String} - HTML string for recipe card
 */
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

/**
 * Render recipes to the DOM
 * @param {Array} recipesToRender - Array of recipes to display
 */
const renderRecipes = (recipesToRender) => {
    const allCardsHTML = recipesToRender
        .map(createRecipeCard)
        .join('');

    recipeContainer.innerHTML = allCardsHTML;
};

// ============================================
// UI UPDATE FUNCTIONS
// ============================================

/**
 * Main function to update display with filtered and sorted recipes
 * Combines filter and sort operations, then renders to screen
 */
const updateDisplay = () => {
    let recipesToDisplay = [...recipes];
    
    // Apply filter
    recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
    
    // Apply sort
    recipesToDisplay = applySort(recipesToDisplay, currentSort);
    
    // Render to screen
    renderRecipes(recipesToDisplay);
    
    // Update button states
    updateActiveButtons();
    
    // Log current state (for debugging)
    console.log(`Displaying ${recipesToDisplay.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`);
};

/**
 * Update which buttons appear active based on current filter/sort state
 */
const updateActiveButtons = () => {
    // Update filter buttons
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === currentFilter) {
            btn.classList.add('active');
        }
    });
    
    // Update sort buttons
    sortButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.sort === currentSort) {
            btn.classList.add('active');
        }
    });
};

// ============================================
// EVENT HANDLERS
// ============================================

/**
 * Handle filter button clicks
 * @param {Event} event - Click event from filter button
 */
const handleFilterClick = (event) => {
    currentFilter = event.target.dataset.filter;
    updateDisplay();
};

/**
 * Handle sort button clicks
 * @param {Event} event - Click event from sort button
 */
const handleSortClick = (event) => {
    currentSort = event.target.dataset.sort;
    updateDisplay();
};

// ============================================
// EVENT LISTENER SETUP
// ============================================

/**
 * Attach click event listeners to all filter and sort buttons
 */
const setupEventListeners = () => {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
    
    sortButtons.forEach(btn => {
        btn.addEventListener('click', handleSortClick);
    });
};

// ============================================
// INITIALIZATION
// ============================================

// Set up event listeners for buttons
setupEventListeners();

// Initial render with default filter and sort
updateDisplay();
