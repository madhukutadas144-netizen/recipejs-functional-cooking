# RecipeJS Part 3 - Quick Reference Guide

## 🎯 What You Need to Know

### IIFE (Immediately Invoked Function Expression)
```javascript
const RecipeApp = (() => {
    // All code here is PRIVATE
    const secretData = "only accessible inside";
    
    return {
        // Only this is PUBLIC
        init: () => console.log(secretData)
    };
})();

// CORRECT: This works
RecipeApp.init();

// WRONG: This doesn't work
console.log(RecipeApp.secretData);  // undefined
```

### Recursion for Nested Steps
```javascript
const renderSteps = (steps, level = 0) => {
    return steps.map((step) => {
        // Case 1: Simple string step
        if (typeof step === 'string') {
            return `<li>${step}</li>`;
        }
        
        // Case 2: Step with substeps (RECURSION!)
        if (step.substeps) {
            const nested = renderSteps(step.substeps, level + 1);
            return `<li>${step.text}<ul>${nested}</ul></li>`;
        }
    });
};
```

### Event Delegation
Instead of adding listeners to every button:
```javascript
// ❌ INEFFICIENT: Many listeners
document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', handle);
});
// Problem: Doesn't work with dynamically added buttons

// ✅ EFFICIENT: One listener
recipeContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('toggle-btn')) {
        handleToggleClick(event);
    }
});
// Benefit: Works even for newly added buttons!
```

## 📊 File Structure

### app.js (650+ lines)
```
RecipeApp (IIFE)
├── PRIVATE: Recipe Data
├── PRIVATE: State (currentFilter, currentSort)
├── PRIVATE: DOM References
├── PRIVATE: Filter Functions
├── PRIVATE: Sort Functions
├── PRIVATE: Recursive renderSteps()
├── PRIVATE: Event Handlers
├── PRIVATE: Listeners Setup
└── PUBLIC API: init(), updateDisplay(), getRecipes()
```

### style.css (250+ lines)
```
Existing Styles (from Part 1 & 2)
├── Header, main, cards, difficulty badges
├── Filter/sort buttons and controls
└── New Part 3 Styles:
    ├── Toggle buttons
    ├── Expandable sections with animations
    ├── Steps list with numbering
    ├── Nested step indentation levels
    └── Ingredients list with checkmarks
```

### index.html (44 lines)
- No changes needed!
- Already has correct structure

## 🔄 Data Flow

### On Page Load:
```
1. HTML loads
2. JS loads
3. DOMContentLoaded event
4. RecipeApp.init() called
5. setupMainListeners() - attach filter/sort listeners
6. updateDisplay()
   ├── Filter recipes
   ├── Sort recipes
   ├── renderRecipes() - create all cards with nested steps
   ├── updateActiveButtons()
   └── setupToggleListeners() - attach one click handler
7. "RecipeApp ready!" logged
```

### When User Clicks Toggle Button:
```
1. Click event fires
2. Event bubbles up to recipeContainer (event delegation)
3. handleToggleClick() checks if it's a toggle button
4. Finds the matching container by data-recipe-id
5. Toggles 'visible' class
6. CSS handles show/hide animation
7. Button text updates
```

## 🧪 Testing Commands (Browser Console)

```javascript
// Test encapsulation
recipes                        // undefined (private!) ✓
currentFilter                  // undefined (private!) ✓
RecipeApp                      // Object { init, updateDisplay, getRecipes }
RecipeApp.init                 // function init()

// Get all recipes
const all = RecipeApp.getRecipes();
all.length                     // 8

// Check first recipe structure
all[0].steps                   // Array with steps and nested steps
all[0].ingredients             // Array of ingredients

// Check nesting
all[0].steps[2]               // { text: "Prepare the sauce", substeps: [...] }
all[0].steps[2].substeps       // Array of substeps
```

## 🎨 CSS Classes Guide

### Visibility
- `.visible` - Added to show sections
- `display: none` - Hidden by default
- `display: block` - Shown when `.visible` added

### Step Indentation
- `.step-level-0` - Main steps (0 padding)
- `.step-level-1` - First substeps (2rem padding)
- `.step-level-2` - Second level (3rem padding)
- `.step-level-3` - Third level (4rem padding)

### Containers
- `.steps-container` - Holds all steps
- `.ingredients-container` - Holds all ingredients
- `.recipe-card` - Individual recipe card

## 🚀 Key Features

### 1. Recursive Rendering
- Handles ANY depth of nesting
- No limit on how deep substeps go
- Automatically indents each level

### 2. Event Delegation
- One listener catches all clicks
- Automatically handles new cards
- More memory efficient

### 3. IIFE Module
- Private internal state
- Public API (init, updateDisplay, getRecipes)
- No global pollution
- Professional structure

### 4. Backward Compatibility
- All Part 1 & 2 features work
- Filters and sorts unchanged
- New features seamlessly integrated

## 📝 Common Tasks

### To Update Recipe Steps:
```javascript
// Find the recipes array inside IIFE (it's private)
// Update the steps array for any recipe
// Save file
// Refresh browser
```

### To Add New Toggle Type (e.g., "Show Notes"):
```javascript
// 1. Add property to recipe: notes: [...]
// 2. Update createRecipeCard() to add button and container
// 3. Update CSS for notes-container
// 4. Event delegation automatically handles it!
```

### To Change Filter/Sort Behavior:
```javascript
// Update filterByDifficulty() or sortByName() functions
// Changes automatically apply through updateDisplay()
```

## 🐛 Debugging Tips

### "Steps not showing?"
```javascript
// Check in console:
RecipeApp.getRecipes()[0].steps  // Should see array of steps
// Check HTML: Recipe card should have data-recipe-id attribute
// Check CSS: .steps-container.visible { display: block; }
```

### "Toggle button not working?"
```javascript
// Check in console when clicking:
// Should see: "Toggled steps for recipe X: shown"
// If not, check event delegation code in handleToggleClick()
```

### "Substeps not indenting correctly?"
```javascript
// Check CSS:
// .step-level-0, .step-level-1, .step-level-2 have padding-left
// Check renderSteps() passes correct level parameter
```

## 🎓 Learning Outcomes

By completing Part 3, you've learned:

1. **IIFE Pattern** - Professional code organization
2. **Recursion** - Solving problems through self-reference
3. **Event Delegation** - Efficient event handling
4. **Encapsulation** - Privacy and public API design
5. **Complex Data Structures** - Nested arrays and objects
6. **CSS Animations** - Smooth transitions
7. **Debugging** - Console logging and testing

## 📚 Related Concepts

### Similar to Recursion:
- Tree data structures
- DOM traversal
- Factorial calculation
- Fibonacci sequence

### Similar to IIFE:
- Module pattern
- Revealing module pattern
- Class encapsulation
- Namespacing

### Similar to Event Delegation:
- Event bubbling
- Event capturing
- Event propagation
- Event.target vs Event.currentTarget

## 🔗 Part 3 to Part 4 Progression

Part 3 (You are here):
- Expandable recipe cards ✓
- IIFE structure ✓
- Recursive steps ✓

Part 4 (Coming next):
- Search functionality
- Favorites system (localStorage)
- Recipe counter
- Final polish

**The IIFE you've created will stay the same!**
Just add new methods to the public API:
```javascript
return {
    init: () => { ... },
    updateDisplay: () => { ... },
    getRecipes: () => { ... },
    
    // NEW for Part 4:
    toggleFavorite: (id) => { ... },
    searchRecipes: (query) => { ... }
};
```

---

## Quick Debug Checklist

- [ ] Open DevTools (F12)
- [ ] Check Console tab for errors
- [ ] See "RecipeApp ready!" message?
- [ ] Click "Show Steps" - does section appear?
- [ ] Check indentation on nested steps
- [ ] Click filter - do cards re-render with toggles still working?
- [ ] Type `RecipeApp.getRecipes()` - see 8 recipes?

---

**You're now a JavaScript architect!** 🎉 Part 3 uses real professional patterns used in production code worldwide.
