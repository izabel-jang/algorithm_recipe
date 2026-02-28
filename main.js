// ========================================
// Global State Management
// ========================================
const appState = {
    currentPage: 1,
    totalPages: 6,
    selectedIngredients: {
        main: [],
        sub: [],
        alternative: []
    },
    selectedTools: {
        heat: [],
        nonHeat: []
    },
    userProfile: {
        gender: '',
        age: '',
        skill: '',
        cuisines: []
    },
    recommendations: []
};

// ========================================
// Page Navigation
// ========================================
function goToPage(pageNumber) {
    if (pageNumber < 1 || pageNumber > appState.totalPages) return;
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(`page${pageNumber}`);
    if (targetPage) {
        targetPage.classList.add('active');
        appState.currentPage = pageNumber;
        
        // Update progress bar
        updateProgressBar();
        
        // Update progress steps
        updateProgressSteps();
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Special handling for specific pages
        if (pageNumber === 3) {
            displaySelectedIngredients();
        } else if (pageNumber === 6) {
            displayRecommendations();
        }
    }
}

function nextPage() {
    // Validation before moving to next page
    if (appState.currentPage === 2) {
        const totalSelected = 
            appState.selectedIngredients.main.length +
            appState.selectedIngredients.sub.length +
            appState.selectedIngredients.alternative.length;
        
        if (totalSelected === 0) {
            alert('최소 1개 이상의 재료를 선택해주세요!');
            return;
        }
    }
    
    if (appState.currentPage === 4) {
        const totalTools = 
            appState.selectedTools.heat.length +
            appState.selectedTools.nonHeat.length;
        
        if (totalTools === 0) {
            alert('최소 1개 이상의 조리도구를 선택해주세요!');
            return;
        }
    }
    
    if (appState.currentPage === 5) {
        if (!validateUserProfile()) {
            alert('모든 항목을 선택해주세요!');
            return;
        }
    }
    
    goToPage(appState.currentPage + 1);
}

function prevPage() {
    goToPage(appState.currentPage - 1);
}

function updateProgressBar() {
    const progressBar = document.getElementById('progressBar');
    const progress = (appState.currentPage / appState.totalPages) * 100;
    progressBar.style.width = `${progress}%`;
}

function updateProgressSteps() {
    const steps = document.querySelectorAll('.progress-step');
    steps.forEach((step, index) => {
        if (index + 1 <= appState.currentPage) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// ========================================
// Ingredient Selection (Page 2)
// ========================================
function initializeIngredientSelection() {
    // Main ingredients
    const mainIngredients = document.querySelectorAll('#mainIngredients .ingredient-card');
    mainIngredients.forEach(card => {
        card.addEventListener('click', () => {
            toggleIngredient(card, 'main');
        });
    });
    
    // Sub ingredients
    const subIngredients = document.querySelectorAll('#subIngredients .ingredient-card');
    subIngredients.forEach(card => {
        card.addEventListener('click', () => {
            toggleIngredient(card, 'sub');
        });
    });
    
    // Alternative ingredients
    const altIngredients = document.querySelectorAll('#alternativeIngredients .ingredient-card');
    altIngredients.forEach(card => {
        card.addEventListener('click', () => {
            toggleIngredient(card, 'alternative');
        });
    });
}

function toggleIngredient(card, category) {
    const ingredient = card.dataset.ingredient;
    const categoryArray = appState.selectedIngredients[category];
    const index = categoryArray.indexOf(ingredient);
    
    if (index > -1) {
        // Remove ingredient
        categoryArray.splice(index, 1);
        card.classList.remove('selected');
    } else {
        // Add ingredient
        categoryArray.push(ingredient);
        card.classList.add('selected');
    }
}

// ========================================
// Ingredient Confirmation (Page 3)
// ========================================
function displaySelectedIngredients() {
    // Display in bowl
    const bowlDisplay = document.getElementById('selectedIngredientsDisplay');
    bowlDisplay.innerHTML = '';
    
    const allIngredients = [
        ...appState.selectedIngredients.main,
        ...appState.selectedIngredients.sub,
        ...appState.selectedIngredients.alternative
    ];
    
    allIngredients.forEach(ingredient => {
        const icon = ingredientIcons[ingredient] || '🥘';
        const span = document.createElement('span');
        span.textContent = icon;
        span.style.animation = 'bounce 1s infinite';
        span.style.animationDelay = `${Math.random() * 0.5}s`;
        bowlDisplay.appendChild(span);
    });
    
    // Display in tags
    displayIngredientTags('mainIngredientsTags', appState.selectedIngredients.main);
    displayIngredientTags('subIngredientsTags', appState.selectedIngredients.sub);
    displayIngredientTags('alternativeIngredientsTags', appState.selectedIngredients.alternative);
}

function displayIngredientTags(elementId, ingredients) {
    const container = document.getElementById(elementId);
    container.innerHTML = '';
    
    if (ingredients.length === 0) {
        container.innerHTML = '<span style="color: #7F8C8D;">선택된 재료가 없습니다</span>';
        return;
    }
    
    ingredients.forEach(ingredient => {
        const tag = document.createElement('div');
        tag.className = 'ingredient-tag';
        tag.innerHTML = `
            <span>${ingredientIcons[ingredient] || '🥘'}</span>
            <span>${ingredientNames[ingredient] || ingredient}</span>
        `;
        container.appendChild(tag);
    });
}

// ========================================
// Cooking Tools Selection (Page 4)
// ========================================
function initializeToolSelection() {
    // Heat tools
    const heatTools = document.querySelectorAll('#heatTools .tool-card');
    heatTools.forEach(card => {
        card.addEventListener('click', () => {
            toggleTool(card, 'heat');
        });
    });
    
    // Non-heat tools
    const nonHeatTools = document.querySelectorAll('#nonHeatTools .tool-card');
    nonHeatTools.forEach(card => {
        card.addEventListener('click', () => {
            toggleTool(card, 'nonHeat');
        });
    });
}

function toggleTool(card, category) {
    const tool = card.dataset.tool;
    const categoryArray = appState.selectedTools[category];
    const index = categoryArray.indexOf(tool);
    
    if (index > -1) {
        categoryArray.splice(index, 1);
        card.classList.remove('selected');
    } else {
        categoryArray.push(tool);
        card.classList.add('selected');
    }
}

// ========================================
// User Profile (Page 5)
// ========================================
function initializeUserProfile() {
    // Gender
    const genderInputs = document.querySelectorAll('input[name="gender"]');
    genderInputs.forEach(input => {
        input.addEventListener('change', () => {
            appState.userProfile.gender = input.value;
        });
    });
    
    // Age
    const ageInputs = document.querySelectorAll('input[name="age"]');
    ageInputs.forEach(input => {
        input.addEventListener('change', () => {
            appState.userProfile.age = input.value;
        });
    });
    
    // Skill
    const skillInputs = document.querySelectorAll('input[name="skill"]');
    skillInputs.forEach(input => {
        input.addEventListener('change', () => {
            appState.userProfile.skill = input.value;
        });
    });
    
    // Cuisine preferences
    const cuisineInputs = document.querySelectorAll('input[name="cuisine"]');
    cuisineInputs.forEach(input => {
        input.addEventListener('change', () => {
            if (input.checked) {
                if (!appState.userProfile.cuisines.includes(input.value)) {
                    appState.userProfile.cuisines.push(input.value);
                }
            } else {
                const index = appState.userProfile.cuisines.indexOf(input.value);
                if (index > -1) {
                    appState.userProfile.cuisines.splice(index, 1);
                }
            }
        });
    });
}

function validateUserProfile() {
    return appState.userProfile.gender !== '' &&
           appState.userProfile.age !== '' &&
           appState.userProfile.skill !== '' &&
           appState.userProfile.cuisines.length > 0;
}

// ========================================
// Recommendation Algorithm (Page 6)
// ========================================
function generateRecommendations() {
    if (!validateUserProfile()) {
        alert('모든 프로필 정보를 입력해주세요!');
        return;
    }
    
    // Get all user selected ingredients
    const allIngredients = [
        ...appState.selectedIngredients.main,
        ...appState.selectedIngredients.sub,
        ...appState.selectedIngredients.alternative
    ];
    
    // Get all user selected tools
    const allTools = [
        ...appState.selectedTools.heat,
        ...appState.selectedTools.nonHeat
    ];
    
    // Get all recipes from preferred cuisines
    let availableRecipes = [];
    appState.userProfile.cuisines.forEach(cuisine => {
        if (recipeDatabase[cuisine]) {
            availableRecipes.push(...recipeDatabase[cuisine]);
        }
    });
    
    // Score each recipe
    const scoredRecipes = availableRecipes.map(recipe => {
        let score = 0;
        
        // 1. Ingredient matching (40 points max)
        const requiredMatch = recipe.requiredIngredients.filter(ing => 
            allIngredients.includes(ing)
        ).length;
        const requiredTotal = recipe.requiredIngredients.length;
        score += (requiredMatch / requiredTotal) * 40;
        
        // 2. Optional ingredient bonus (10 points max)
        const optionalMatch = recipe.optionalIngredients.filter(ing => 
            allIngredients.includes(ing)
        ).length;
        score += Math.min(optionalMatch * 2, 10);
        
        // 3. Tool availability (30 points max)
        const toolMatch = recipe.tools.filter(tool => 
            allTools.includes(tool)
        ).length;
        const toolTotal = recipe.tools.length;
        score += (toolMatch / toolTotal) * 30;
        
        // 4. Skill level matching (20 points max)
        const skillLevels = { beginner: 1, intermediate: 2, advanced: 3 };
        const userSkillLevel = skillLevels[appState.userProfile.skill] || 2;
        const recipeSkillLevel = skillLevels[recipe.difficulty] || 2;
        
        if (recipeSkillLevel <= userSkillLevel) {
            score += 20;
        } else if (recipeSkillLevel === userSkillLevel + 1) {
            score += 10; // Challenge recipe
        }
        
        // 5. Age-based preference adjustment
        if (appState.userProfile.age === '10s' || appState.userProfile.age === '20s') {
            if (recipe.tags.includes('간편') || recipe.tags.includes('튀김')) {
                score += 5;
            }
        } else if (appState.userProfile.age === '50s') {
            if (recipe.tags.includes('건강') || recipe.tags.includes('국물')) {
                score += 5;
            }
        }
        
        return {
            ...recipe,
            score: score,
            matchPercentage: Math.round((score / 100) * 100)
        };
    });
    
    // Sort by score and get top 3
    scoredRecipes.sort((a, b) => b.score - a.score);
    appState.recommendations = scoredRecipes.slice(0, 3);
    
    // Go to recommendations page
    nextPage();
}

function displayRecommendations() {
    // Display user profile badge
    const userProfileText = document.getElementById('userProfileText');
    const genderText = appState.userProfile.gender === 'male' ? '남성' : 
                       appState.userProfile.gender === 'female' ? '여성' : '기타';
    const ageText = appState.userProfile.age.replace('s', '대');
    const skillText = appState.userProfile.skill === 'beginner' ? '초보' :
                      appState.userProfile.skill === 'intermediate' ? '중급' : '고급';
    const cuisineText = appState.userProfile.cuisines.map(c => {
        const names = { korean: '한식', chinese: '중식', japanese: '일식', western: '양식' };
        return names[c];
    }).join(', ');
    
    userProfileText.textContent = `${genderText} · ${ageText} · ${skillText} · ${cuisineText}`;
    
    // Display recipe cards
    const grid = document.getElementById('recommendationsGrid');
    grid.innerHTML = '';
    
    appState.recommendations.forEach((recipe, index) => {
        const card = createRecipeCard(recipe, index + 1);
        grid.appendChild(card);
    });
    
    // Display algorithm analysis
    displayAlgorithmAnalysis();
}

function createRecipeCard(recipe, rank) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    
    card.innerHTML = `
        <div class="recipe-rank">${rank}</div>
        <div class="recipe-image">${recipe.emoji}</div>
        <div class="recipe-info">
            <h3 class="recipe-title">${recipe.name}</h3>
            <p class="recipe-description">${recipe.description}</p>
            <div class="recipe-meta">
                <div class="meta-item">
                    <i class="fas fa-clock"></i>
                    <span>${recipe.cookingTime}분</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-signal"></i>
                    <span>${recipe.difficulty === 'beginner' ? '초보' : 
                           recipe.difficulty === 'intermediate' ? '중급' : '고급'}</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-percentage"></i>
                    <span>${recipe.matchPercentage}% 일치</span>
                </div>
            </div>
            <div class="recipe-tags">
                ${recipe.tags.map(tag => `<span class="recipe-tag">${tag}</span>`).join('')}
            </div>
        </div>
    `;
    
    return card;
}

function displayAlgorithmAnalysis() {
    const analysisContainer = document.getElementById('algorithmAnalysis');
    const allIngredients = [
        ...appState.selectedIngredients.main,
        ...appState.selectedIngredients.sub,
        ...appState.selectedIngredients.alternative
    ];
    
    analysisContainer.innerHTML = `
        <div class="algorithm-analysis-item">
            <strong>선택된 재료:</strong> ${allIngredients.length}개
        </div>
        <div class="algorithm-analysis-item">
            <strong>선택된 조리도구:</strong> ${appState.selectedTools.heat.length + appState.selectedTools.nonHeat.length}개
        </div>
        <div class="algorithm-analysis-item">
            <strong>선호 음식 스타일:</strong> ${appState.userProfile.cuisines.map(c => {
                const names = { korean: '한식', chinese: '중식', japanese: '일식', western: '양식' };
                return names[c];
            }).join(', ')}
        </div>
        <div class="algorithm-analysis-item">
            <strong>추천 근거:</strong> 재료 일치도(40%), 조리도구 가용성(30%), 난이도 적합성(20%), 부가 재료(10%)를 
            종합적으로 분석하여 가장 적합한 레시피 3개를 선정했습니다.
        </div>
    `;
}

// ========================================
// Initialization
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initializeIngredientSelection();
    initializeToolSelection();
    initializeUserProfile();
    
    // Set initial progress
    updateProgressBar();
    updateProgressSteps();
    
    // Show first page
    goToPage(1);
    
    console.log('Algorithm as Recipe - Initialized successfully! 🍳');
});
