# RecipeJS Part 4 - Visual & Code Reference 📚

## File Structure

```
recipejs-functional-cooking/
├── index.html                          ← Updated with search, counter, favorites filter
├── style.css                           ← Updated with new component styles
├── app.js                              ← Updated with Part 4 features
├── PART4_IMPLEMENTATION.md             ← Feature details
├── PART4_QUICK_REFERENCE.md            ← Testing guide
├── PART4_COMPLETE.md                   ← Full summary
├── VERIFICATION_PART4_COMPLETE.md      ← Verification checklist
└── README.md                           ← Original project docs
```

---

## HTML Changes

### Search Bar (Header)

```html
<header>
    <h1>🍳 RecipeJS</h1>
    <p>Your Functional Cooking Companion</p>
    
    <!-- Search Bar -->
    <div class="search-bar">
        <input 
            type="text" 
            id="search-input" 
            placeholder="Search recipes by name or ingredients..."
            class="search-input"
        >
        <button id="clear-search-btn" class="clear-search-btn" style="display: none;">
            ✕ Clear
        </button>
    </div>
</header>
```

**Element IDs to Reference in JavaScript:**
- `search-input` - Main search field
- `clear-search-btn` - Clear button (hidden by default)

---

### Recipe Counter (Main)

```html
<main>
    <!-- Recipe Counter -->
    <div class="recipe-counter-section">
        <p id="recipe-counter">Showing 8 of 8 recipes</p>
    </div>
    
    <!-- Rest of main content... -->
</main>
```

**Element ID to Reference:**
- `recipe-counter` - Counter display

---

### Favorites Filter Button

```html
<div class="filter-buttons">
    <h3>Filter by Difficulty:</h3>
    <button class="filter-btn active" data-filter="all">Show All Recipes</button>
    <button class="filter-btn" data-filter="easy">Easy Recipes</button>
    <button class="filter-btn" data-filter="medium">Medium Recipes</button>
    <button class="filter-btn" data-filter="hard">Hard Recipes</button>
    <button class="filter-btn" data-filter="quick">Quick Recipes (Under 30 min)</button>
    <button class="filter-btn" data-filter="favorites">❤️ Favorites Only</button>
</div>
```

**New Filter Type:**
- `data-filter="favorites"` - Triggers `filterByFavorites()`

---

## CSS Changes

### Search Bar Styling

```css
.search-bar {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    margin-top: 1.5rem;
    align-items: center;
}

.search-input {
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 25px;
    width: 100%;
    max-width: 400px;
    background-color: rgba(255, 255, 255, 0.2);
    color: white;
    outline: none;
    transition: all 0.3s ease;
}

.search-input::placeholder {
    color: rgba(255, 255, 255, 0.7);
}

.search-input:focus {
    background-color: rgba(255, 255, 255, 0.3);
    border-color: white;
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.3);
}

.clear-search-btn {
    padding: 0.75rem 1.5rem;
    font-size: 0.9rem;
    border: 2px solid white;
    background-color: rgba(255, 255, 255, 0.2);
    color: white;
    border-radius: 25px;
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 500;
    white-space: nowrap;
}

.clear-search-btn:hover {
    background-color: rgba(255, 255, 255, 0.3);
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
}
```

---

### Recipe Counter Styling

```css
.recipe-counter-section {
    text-align: center;
    margin-bottom: 1.5rem;
    padding: 0.75rem 0;
    background-color: rgba(102, 126, 234, 0.1);
    border-radius: 8px;
    border-left: 4px solid #667eea;
}

#recipe-counter {
    font-size: 1rem;
    color: #667eea;
    font-weight: 500;
    margin: 0;
}
```

---

### Favorite Button Styling

```css
.favorite-btn {
    padding: 0.5rem 1rem;
    border: none;
    background-color: transparent;
    color: #667eea;
    font-size: 1.5rem;
    cursor: pointer;
    transition: all 0.3s ease;
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    flex-shrink: 0;
}

.favorite-btn:hover {
    background-color: rgba(102, 126, 234, 0.1);
    transform: scale(1.1);
}

.favorite-btn.favorited {
    color: #e74c3c;
    text-shadow: 0 0 5px rgba(231, 76, 60, 0.3);
}

.favorite-btn.favorited:hover {
    background-color: rgba(231, 76, 60, 0.1);
}
```

---

## JavaScript Key Functions

### State Variables

```javascript
// Added to state management section
let searchQuery = '';                    // Current search term
let favorites = loadFavorites();         // Favorited recipe IDs
let debounceTimer = null;                // Debounce control
```

### Search Filter

```javascript
const filterBySearch = (recipeList, query) => {
    if (!query || query.trim().length === 0) {
        return recipeList;
    }

    const lowerQuery = query.toLowerCase().trim();

    return recipeList.filter(recipe => {
        const titleMatch = recipe.title.toLowerCase().includes(lowerQuery);
        const ingredientMatch = recipe.ingredients.some(ingredient =>
            ingredient.toLowerCase().includes(lowerQuery)
        );
        const descriptionMatch = recipe.description.toLowerCase().includes(lowerQuery);
        return titleMatch || ingredientMatch || descriptionMatch;
    });
};
```

### Favorites Filter

```javascript
const filterByFavorites = (recipeList) => {
    return recipeList.filter(recipe => favorites.includes(recipe.id));
};
```

### Updated applyFilter

```javascript
const applyFilter = (recipeList, filterType) => {
    if (filterType === 'quick') {
        return filterByTime(recipeList, 30);
    }
    if (filterType === 'favorites') {  // NEW
        return filterByFavorites(recipeList);
    }
    return filterByDifficulty(recipeList, filterType);
};
```

### Recipe Counter

```javascript
const updateRecipeCounter = (shown, total) => {
    if (recipeCounter) {
        recipeCounter.textContent = `Showing ${shown} of ${total} recipes`;
    }
};
```

### Favorites Management

```javascript
const saveFavorites = () => {
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
    console.log('Favorites saved to localStorage:', favorites);
};

const loadFavorites = () => {
    const saved = localStorage.getItem('recipeFavorites');
    return saved ? JSON.parse(saved) : [];
};

const toggleFavorite = (recipeId) => {
    if (favorites.includes(recipeId)) {
        favorites = favorites.filter(id => id !== recipeId);
        console.log(`Removed recipe ${recipeId} from favorites`);
    } else {
        favorites.push(recipeId);
        console.log(`Added recipe ${recipeId} to favorites`);
    }
    saveFavorites();
    updateDisplay();
};
```

### Debounced Search Handler

```javascript
const handleSearch = (event) => {
    clearTimeout(debounceTimer);
    
    debounceTimer = setTimeout(() => {
        searchQuery = event.target.value;
        
        if (searchQuery.trim().length > 0) {
            clearSearchBtn.style.display = 'inline-block';
        } else {
            clearSearchBtn.style.display = 'none';
        }
        
        updateDisplay();
        console.log(`Search executed: "${searchQuery}"`);
    }, 300);  // 300ms debounce
};

const handleClearSearch = () => {
    searchQuery = '';
    searchInput.value = '';
    clearSearchBtn.style.display = 'none';
    updateDisplay();
    searchInput.focus();
    console.log('Search cleared');
};
```

### Favorite Click Handler

```javascript
const handleFavoriteClick = (event) => {
    if (!event.target.classList.contains('favorite-btn')) {
        return;
    }

    const recipeId = parseInt(event.target.dataset.recipeId);
    toggleFavorite(recipeId);
};

const setupFavoriteListeners = () => {
    recipeContainer.removeEventListener('click', handleFavoriteClick);
    recipeContainer.addEventListener('click', handleFavoriteClick);
};
```

### Updated Recipe Card

```javascript
const createRecipeCard = (recipe) => {
    const isFavorited = favorites.includes(recipe.id);
    const favoriteClass = isFavorited ? 'favorited' : '';
    const favoriteEmoji = isFavorited ? '❤️' : '🤍';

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

            <div class="recipe-actions">
                <button 
                    class="favorite-btn ${favoriteClass}" 
                    data-recipe-id="${recipe.id}"
                    title="Add to favorites"
                >
                    ${favoriteEmoji}
                </button>

                <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="steps">
                    Show Steps
                </button>
                <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="ingredients">
                    Show Ingredients
                </button>
            </div>

            <!-- Steps and ingredients containers... -->
        </div>
    `;
};
```

### Updated updateDisplay

```javascript
const updateDisplay = () => {
    let recipesToDisplay = [...recipes];
    
    // Part 4: Apply search first
    recipesToDisplay = filterBySearch(recipesToDisplay, searchQuery);
    
    // Apply filter
    recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
    
    // Apply sort
    recipesToDisplay = applySort(recipesToDisplay, currentSort);
    
    // Render to screen
    renderRecipes(recipesToDisplay);
    
    // Part 4: Update counter
    updateRecipeCounter(recipesToDisplay.length, recipes.length);
    
    // Update buttons and listeners
    updateActiveButtons();
    setupToggleListeners();
    setupFavoriteListeners();  // Part 4: Re-attach
    
    console.log(`Displaying ${recipesToDisplay.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort}, Search: "${searchQuery}")`);
};
```

### Updated setupMainListeners

```javascript
const setupMainListeners = () => {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
    
    sortButtons.forEach(btn => {
        btn.addEventListener('click', handleSortClick);
    });
    
    // Part 4: Search listeners
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', handleClearSearch);
    }
    
    console.log("Event listeners attached!");
};
```

### Updated init

```javascript
init: () => {
    console.log("🍳 RecipeApp initializing...");
    setupMainListeners();
    favorites = loadFavorites();  // Part 4
    updateDisplay();
    console.log("✅ RecipeApp ready! Loaded favorites:", favorites);
}
```

---

## Data Flow Diagrams

### Search Flow

```
User Input (keydown)
         ↓
   handleSearch()
         ↓
   Clear old timer
   Set new 300ms timer
         ↓
   [User stops typing]
   [Timer expires (300ms)]
         ↓
   Update searchQuery
   updateDisplay()
         ↓
   filterBySearch()
   filterByDifficulty()
   applySort()
         ↓
   renderRecipes()
   updateRecipeCounter()
         ↓
   Display Results
```

### Favorite Flow

```
User Clicks ❤️
         ↓
handleFavoriteClick()
         ↓
toggleFavorite(id)
         ↓
   if (id in favorites)
      Remove from array
   else
      Add to array
         ↓
   saveFavorites()
         ↓
   updateDisplay()
         ↓
   createRecipeCard()
   (new heart emoji)
         ↓
   Display Updated Card
```

---

## localStorage Structure

### Key
```
'recipeFavorites'
```

### Value (JSON String)
```json
"[1,3,5,7]"
```

### Parsed JavaScript
```javascript
[1, 3, 5, 7]
```

### Operations

```javascript
// Save
localStorage.setItem('recipeFavorites', JSON.stringify([1, 3, 5, 7]));

// Load
const favorites = JSON.parse(localStorage.getItem('recipeFavorites')) || [];

// Clear
localStorage.removeItem('recipeFavorites');

// Check in DevTools
// F12 → Application → Local Storage → [domain] → recipeFavorites
```

---

## Testing Queries

### Console Testing

```javascript
// View all favorites
console.log(JSON.parse(localStorage.getItem('recipeFavorites')));

// Test search manually
const results = RecipeApp.getRecipes().filter(r => 
    r.title.toLowerCase().includes('chicken')
);
console.log(results);

// Clear favorites
localStorage.removeItem('recipeFavorites');
location.reload();
```

---

## Performance Notes

### Debouncing Benefit

**Without debouncing** (Bad):
```
User types: "chicken"
Keystroke 1: Search runs with "c"
Keystroke 2: Search runs with "ch"
Keystroke 3: Search runs with "chi"
Keystroke 4: Search runs with "chic"
Keystroke 5: Search runs with "chick"
Keystroke 6: Search runs with "chicke"
Keystroke 7: Search runs with "chicken"
Total: 7 searches
```

**With debouncing** (Good):
```
User types: "chicken"
Keystroke 1-7: Timers keep resetting
After user stops (300ms passes)
Total: 1 search
```

**Savings**: 85% fewer function calls!

---

## Common CSS Colors

```css
Primary Blue:    #667eea
Purple Accent:   #764ba2
Success Green:   #155724
Warning Red:     #e74c3c
Light Gray:      #f5f5f5
White:           #ffffff
Text Dark:       #333333
Text Light:      #666666
Border Light:    #dddddd
```

---

## Responsive Breakpoint

```css
@media (max-width: 768px) {
    /* Mobile styles applied */
    /* Search bar stacks vertically */
    /* Buttons become full width */
    /* Font sizes reduce */
}
```

---

This reference contains all the code snippets and structures needed to understand the Part 4 implementation!
