
// --- DOM Elements ---
const mainMenu = document.getElementById('main-menu');
const gameWrapper = document.getElementById('game-wrapper');
const freeModeBtn = document.getElementById('free-mode-btn');
const adventureModeBtn = document.getElementById('adventure-mode-btn');
const resetProgressBtn = document.getElementById('reset-progress-btn');
const backToMenuBtn = document.getElementById('back-to-menu-btn');
const howToPlayBtn = document.getElementById('how-to-play-btn');
const levelDisplay = document.getElementById('level-display');

const pantry = document.getElementById('pantry');
const emojiList = document.querySelector('.emoji-list');
const pot = document.getElementById('pot');
const cookBtn = document.getElementById('cook-btn');
const clearBtn = document.getElementById('clear-btn');
const resultDiv = document.getElementById('result');

// Modals & Buttons
const recipeBookBtn = document.getElementById('recipe-book-btn');
const recipeModal = document.getElementById('recipe-modal');
const closeRecipeBtn = document.getElementById('close-recipe-btn');
const discoveredRecipesList = document.getElementById('discovered-recipes');
const howToPlayModal = document.getElementById('how-to-play-modal');
const closeHowToPlayBtn = document.getElementById('close-how-to-play-btn');

// Streak Counter Elements
const streakCounter = document.getElementById('streak-counter');

// --- Game Data ---
const allRecipes = [
    { result: '🍽️', name: 'Desayuno', ingredients: ['🍳', '🍞', '🧂'] },
    { result: '🥤', name: 'Jugo de Naranja', ingredients: ['🍊'] },
    { result: '🍔', name: 'Hamburguesa', ingredients: ['🥩', '🍞', '🧀', '🍅', '🥬'] },
    { result: '🍟', name: 'Papas Fritas', ingredients: ['🥔', '🧂'] },
    { result: '🍰', name: 'Pastel de Fresa', ingredients: ['🍓', '🍫', '🍯'] },
    { result: '🥛', name: 'Batido de Fresa', ingredients: ['🍓', '🥛'] },
    { result: '🍕', name: 'Pizza', ingredients: ['🍕', '🧀', '🍅', '🍄', '🍖', '🌿'] },
    { result: '🍝', name: 'Espagueti', ingredients: ['🍝', '🍅', '🧄', '🌿'] },
    { result: '🍣', name: 'Sushi', ingredients: ['🍚', '🐟', '🌱'] },
    { result: '🍵', name: 'Té Verde', ingredients: ['🍵'] },
    { result: '🍦', name: 'Helado', ingredients: ['🍦', '🍌', '🍫'] },
    { result: '🍩', name: 'Donas', ingredients: ['🍩', '🍯'] },
    { result: '🌮', name: 'Tacos', ingredients: ['🌮', '🥩', '🌽', '🌶️'] },
    { result: '🍹', name: 'Agua de Jamaica', ingredients: ['🌺', '🍋', '🍯'] },
    { result: '🥪', name: 'Sándwich', ingredients: ['🥪', '🥒', '🥬', '🍅', '🧀'] },
    { result: '🥗', name: 'Ensalada', ingredients: ['🥗', '🥒', '🍅', '🍋'] },
    { result: '🧁', name: 'Cupcake', ingredients: ['🧁', '🍫', '🍓'] },
    { result: '🥘', name: 'Paella', ingredients: ['🥘', '🦐', '🌽', '🍅', '🌿'] },
    { result: '🍷', name: 'Sangría', ingredients: ['🍷', '🍊', '🍇', '🍋'] },
    { result: '🍮', name: 'Flan', ingredients: ['🍮', '🍯'] },
    { result: '🥞', name: 'Hotcakes', ingredients: ['🥞', '🥚', '🥛', '🍯'] },
    { result: '☕', name: 'Café', ingredients: ['☕'] },
    { result: '🥣', name: 'Fruta con Yogurt', ingredients: ['🍓', '🍌', '🥣'] },
    { result: '🥐', name: 'Croissant', ingredients: ['🥐', '🧈'] },
    { result: '🥞', name: 'Crepas de Nutella', ingredients: ['🥞', '🍫', '🍓'] },
    { result: '🥗', name: 'Ratatouille', ingredients: ['🍆', '🫑', '🍅', '🧄', '🌿'] },
    { result: '🍜', name: 'Ramen', ingredients: ['🍜', '🥩', '🧄', '🍳'] },
    { result: '🥟', name: 'Dumplings', ingredients: ['🥟', '🐟', '🌱'] },
    { result: '🍵', name: 'Té de Jazmín', ingredients: ['🌸', '🍵'] },
    { result: '🎂', name: 'Pastel', ingredients: ['🎂', '🧁', '🍓'] },
    { result: '🍕', name: 'Pizza Dulce', ingredients: ['🍕', '🍫', '🍓'] },
    { result: '🍋', name: 'Limonada', ingredients: ['🍋', '💧', '🍯'] },
    { result: '🥩', name: 'Filete con Papas', ingredients: ['🥩', '🥔', '🥦'] },
    { result: '🥣', name: 'Sopa de Mariscos', ingredients: ['🦞', '🐟', '🥘', '🌿'] },
    { result: '🍰', name: 'Tiramisú', ingredients: ['☕', '🍪', '🍦', '🍫'] }
];

const levels = [
    { name: "Nivel 1 – Desayuno Exprés", goalDescription: "Prepara: Desayuno (🍽️)", goals: ['🍽️'], ingredients: ['🍳', '🍞', '🧂'] },
    { name: "Nivel 2 – Refresco de Media Mañana", goalDescription: "Prepara: Jugo de Naranja (🥤)", goals: ['🥤'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛'] },
    { name: "Nivel 3 – Comida Rápida", goalDescription: "Prepara: Hamburguesa (🍔), Papas Fritas (🍟)", goals: ['🍔', '🍟'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛', '🥩', '🧀', '🍅', '🥬', '🥔'] },
    { name: "Nivel 4 – Hora del Postre", goalDescription: "Prepara: Pastel (🍰), Batido (🥛)", goals: ['🍰', '🥛'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛', '🥩', '🧀', '🍅', '🥬', '🥔', '🍓', '🍫', '🍯'] },
    { name: "Nivel 5 – Cena Italiana", goalDescription: "Prepara: Pizza (🍕), Espagueti (🍝)", goals: ['🍕', '🍝'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛', '🥩', '🧀', '🍅', '🥬', '🥔', '🍓', '🍫', '🍯', '🍕', '🍄', '🍖', '🌿', '🍝', '🧄'] },
    { name: "Nivel 6 – Especial Asiático", goalDescription: "Prepara: Sushi (🍣), Té Verde (🍵)", goals: ['🍣', '🍵'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛', '🥩', '🧀', '🍅', '🥬', '🥔', '🍓', '🍫', '🍯', '🍕', '🍄', '🍖', '🌿', '🍝', '🧄', '🍚', '🐟', '🌱', '🍵'] },
    { name: "Nivel 7 – Dulce Tentación", goalDescription: "Prepara: Helado (🍦), Donas (🍩)", goals: ['🍦', '🍩'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛', '🥩', '🧀', '🍅', '🥬', '🥔', '🍓', '🍫', '🍯', '🍕', '🍄', '🍖', '🌿', '🍝', '🧄', '🍚', '🐟', '🌱', '🍵', '🍦', '🍌', '🍩'] },
    { name: "Nivel 8 – Banquete Mexicano", goalDescription: "Prepara: Tacos (🌮), Agua de Jamaica (🍹)", goals: ['🌮', '🍹'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛', '🥩', '🧀', '🍅', '🥬', '🥔', '🍓', '🍫', '🍯', '🍕', '🍄', '🍖', '🌿', '🍝', '🧄', '🍚', '🐟', '🌱', '🍵', '🍦', '🍌', '🍩', '🌮', '🌽', '🌶️', '🌺', '🍋'] },
    { name: "Nivel 9 – Picnic", goalDescription: "Prepara: Sándwich (🥪), Ensalada (🥗), Cupcake (🧁)", goals: ['🥪', '🥗', '🧁'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛', '🥩', '🧀', '🍅', '🥬', '🥔', '🍓', '🍫', '🍯', '🍕', '🍄', '🍖', '🌿', '🍝', '🧄', '🍚', '🐟', '🌱', '🍵', '🍦', '🍌', '🍩', '🌮', '🌽', '🌶️', '🌺', '🍋', '🥪', '🥒', '🥗', '🧁'] },
    { name: "Nivel 10 – Banquete del Chef", goalDescription: "Prepara: Paella (🥘), Sangría (🍷), Flan (🍮)", goals: ['🥘', '🍷', '🍮'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛', '🥩', '🧀', '🍅', '🥬', '🥔', '🍓', '🍫', '🍯', '🍕', '🍄', '🍖', '🌿', '🍝', '🧄', '🍚', '🐟', '🌱', '🍵', '🍦', '🍌', '🍩', '🌮', '🌽', '🌶️', '🌺', '🍋', '🥪', '🥒', '🥗', '🧁', '🥘', '🦐', '🍇', '🍷', '🍮'] },
    { name: "Nivel 11 – Desayuno Deluxe", goalDescription: "Prepara: Hotcakes (🥞), Café (☕), Fruta con Yogurt (🥣)", goals: ['🥞', '☕', '🥣'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛', '🥩', '🧀', '🍅', '🥬', '🥔', '🍓', '🍫', '🍯', '🍕', '🍄', '🍖', '🌿', '🍝', '🧄', '🍚', '🐟', '🌱', '🍵', '🍦', '🍌', '🍩', '🌮', '🌽', '🌶️', '🌺', '🍋', '🥪', '🥒', '🥗', '🧁', '🥘', '🦐', '🍇', '🍷', '🍮', '🥞', '🥣'] },
    { name: "Nivel 12 – Buffet Francés", goalDescription: "Prepara: Croissant (🥐), Crepas (🥞), Ratatouille (🥗)", goals: ['🥐', '🥞', '🥗'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛', '🥩', '🧀', '🍅', '🥬', '🥔', '🍓', '🍫', '🍯', '🍕', '🍄', '🍖', '🌿', '🍝', '🧄', '🍚', '🐟', '🌱', '🍵', '🍦', '🍌', '🍩', '🌮', '🌽', '🌶️', '🌺', '🍋', '🥪', '🥒', '🥗', '🧁', '🥘', '🦐', '🍇', '🍷', '🍮', '🥞', '🥣', '🥐', '🧈', '🍆', '🫑'] },
    { name: "Nivel 13 – Fusión Oriental", goalDescription: "Prepara: Ramen (🍜), Dumplings (🥟), Té de Jazmín (🍵)", goals: ['🍜', '🥟', '🍵'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛', '🥩', '🧀', '🍅', '🥬', '🥔', '🍓', '🍫', '🍯', '🍕', '🍄', '🍖', '🌿', '🍝', '🧄', '🍚', '🐟', '🌱', '🍵', '🍦', '🍌', '🍩', '🌮', '🌽', '🌶️', '🌺', '🍋', '🥪', '🥒', '🥗', '🧁', '🥘', '🦐', '🍇', '🍷', '🍮', '🥞', '🥣', '🥐', '🧈', '🍆', '🫑', '🍜', '🥟', '🌸'] },
    { name: "Nivel 14 – Fiesta de Cumpleaños", goalDescription: "Prepara: Pastel (🎂), Pizza Dulce (🍕), Limonada (🍋)", goals: ['🎂', '🍕', '🍋'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛', '🥩', '🧀', '🍅', '🥬', '🥔', '🍓', '🍫', '🍯', '🍕', '🍄', '🍖', '🌿', '🍝', '🧄', '🍚', '🐟', '🌱', '🍵', '🍦', '🍌', '🍩', '🌮', '🌽', '🌶️', '🌺', '🍋', '🥪', '🥒', '🥗', '🧁', '🥘', '🦐', '🍇', '🍷', '🍮', '🥞', '🥣', '🥐', '🧈', '🍆', '🫑', '🍜', '🥟', '🌸', '🎂', '💧'] },
    { name: "Nivel 15 – Banquete Gourmet Final", goalDescription: "Prepara: Filete (🥩), Sopa (🥣), Tiramisú (🍰)", goals: ['🥩', '🥣', '🍰'], ingredients: ['🍳', '🍞', '🧂', '🍊', '🥛', '🥩', '🧀', '🍅', '🥬', '🥔', '🍓', '🍫', '🍯', '🍕', '🍄', '🍖', '🌿', '🍝', '🧄', '🍚', '🐟', '🌱', '🍵', '🍦', '🍌', '🍩', '🌮', '🌽', '🌶️', '🌺', '🍋', '🥪', '🥒', '🥗', '🧁', '🥘', '🦐', '🍇', '🍷', '🍮', '🥞', '🥣', '🥐', '🧈', '🍆', '🫑', '🍜', '🥟', '🌸', '🎂', '💧', '🥦', '🦞', '🍪'] }
];

// --- Game State ---
let ingredientsInPot = [];
let discoveredRecipes = new Set();
let currentLevel = 0;
let activeLevelGoals = [];

// --- Game Mode Setup ---
function showMenu() {
    gameWrapper.classList.add('hidden');
    mainMenu.classList.remove('hidden');
    clearPot();
}

function startFreeMode() {
    document.body.dataset.mode = 'free';
    gameWrapper.classList.remove('hidden');
    mainMenu.classList.add('hidden');
    levelDisplay.style.display = 'none';
    recipeBookBtn.style.display = 'inline-block';

    const shuffled = [...allRecipes].sort(() => 0.5 - Math.random());
    const startingRecipes = shuffled.slice(0, 15);
    
    discoveredRecipes = new Set();
    startingRecipes.forEach(recipe => {
        const recipeString = `${recipe.result} = ${recipe.ingredients.join(' + ')}`;
        discoveredRecipes.add(recipeString);
    });

    const allIngredients = new Set();
    allRecipes.forEach(recipe => {
        recipe.ingredients.forEach(ing => allIngredients.add(ing));
    });

    populatePantry(Array.from(allIngredients));
    initializeDragAndDrop();
}

function startAdventureMode() {
    document.body.dataset.mode = 'adventure';
    gameWrapper.classList.remove('hidden');
    mainMenu.classList.add('hidden');
    levelDisplay.style.display = 'block';
    recipeBookBtn.style.display = 'none';
    
    const savedLevel = parseInt(localStorage.getItem('emojiChefAdventureLevel')) || 0;
    currentLevel = savedLevel;
    startLevel(currentLevel);
}

function startLevel(levelIndex) {
    if (levelIndex >= levels.length) {
        levelDisplay.innerHTML = "<h1>¡Felicidades!</h1><p>¡Has completado todos los niveles!</p>";
        populatePantry([]);
        cookBtn.disabled = true;
        return;
    }

    const level = levels[levelIndex];
    activeLevelGoals = [...level.goals];
    localStorage.setItem('emojiChefAdventureLevel', levelIndex);

    levelDisplay.innerHTML = `<h2>${level.name}</h2><p>${level.goalDescription}</p>`;
    populatePantry(level.ingredients);
    initializeDragAndDrop();
    clearPot();
}

function resetProgress(){
    localStorage.removeItem('emojiChefAdventureLevel');
    localStorage.removeItem('emojiChefLevelStreak'); // Also reset streak
    alert('¡Progreso del Modo Aventura reiniciado!');
    setupLevelStreak(); // Update UI
}

// --- Streak Logic ---
function setupLevelStreak() {
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    let streakData = JSON.parse(localStorage.getItem('emojiChefLevelStreak')) || { count: 0, date: '' };

    if (streakData.date !== today && streakData.date !== yesterday) {
        streakData.count = 0;
        localStorage.setItem('emojiChefLevelStreak', JSON.stringify(streakData));
    }
    streakCounter.textContent = `🔥 Racha: ${streakData.count}`;
}

function handleLevelCompletionStreak() {
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    let streakData = JSON.parse(localStorage.getItem('emojiChefLevelStreak')) || { count: 0, date: '' };

    if (streakData.date !== today) { // Only update streak once per day
        if (streakData.date === yesterday) {
            streakData.count++;
        } else {
            streakData.count = 1;
        }
        streakData.date = today;
        localStorage.setItem('emojiChefLevelStreak', JSON.stringify(streakData));
        streakCounter.textContent = `🔥 Racha: ${streakData.count}`;
        alert(`¡Nivel completado! Tu racha ha aumentado a ${streakData.count}.`);
    }
}

// --- Core Logic ---

function populatePantry(ingredients) {
    emojiList.innerHTML = '';
    ingredients.forEach(emoji => {
        const span = document.createElement('span');
        span.className = 'emoji';
        span.draggable = true;
        span.dataset.emoji = emoji;
        span.textContent = emoji;
        emojiList.appendChild(span);
    });
}

function initializeDragAndDrop() {
    const emojis = document.querySelectorAll('.emoji');
    emojis.forEach(emoji => {
        emoji.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', e.target.dataset.emoji);
        });
    });
}

function clearPot() {
    ingredientsInPot = [];
    pot.innerHTML = '';
    resultDiv.innerHTML = '';
}

pot.addEventListener('dragover', (e) => e.preventDefault());

pot.addEventListener('drop', (e) => {
    e.preventDefault();
    const emojiData = e.dataTransfer.getData('text/plain');
    if (emojiData) {
        ingredientsInPot.push(emojiData);
        pot.innerHTML += `<span>${emojiData}</span>`;
    }
});

cookBtn.addEventListener('click', () => {
    if (ingredientsInPot.length === 0) return;

    const sortedIngredients = [...ingredientsInPot].sort();
    let foundRecipe = null;

    for (const recipe of allRecipes) {
        const recipeIngredients = [...recipe.ingredients].sort();
        if (JSON.stringify(sortedIngredients) === JSON.stringify(recipeIngredients)) {
            foundRecipe = recipe;
            break;
        }
    }

    if (foundRecipe) {
        resultDiv.innerHTML = foundRecipe.result;
        
        if (document.body.dataset.mode === 'free') {
            const recipeString = `${foundRecipe.result} = ${foundRecipe.ingredients.join(' + ')}`;
            discoveredRecipes.add(recipeString);
        } else if (document.body.dataset.mode === 'adventure') {
            const goalIndex = activeLevelGoals.indexOf(foundRecipe.result);
            if (goalIndex > -1) {
                activeLevelGoals.splice(goalIndex, 1);
                let remainingGoals = activeLevelGoals.length > 0 ? `Faltan: ${activeLevelGoals.join(', ')}` : "¡Todos los objetivos listos!";
                levelDisplay.innerHTML = `<h2>${levels[currentLevel].name}</h2><p>¡Bien hecho! ${remainingGoals}</p>`;
            }

            if (activeLevelGoals.length === 0) {
                handleLevelCompletionStreak();
                levelDisplay.innerHTML += `<br><h3>¡Nivel Completado!</h3><button id="next-level-btn">Siguiente Nivel</button>`;
                document.getElementById('next-level-btn').addEventListener('click', () => {
                    currentLevel++;
                    startLevel(currentLevel);
                });
            }
        }
    } else {
        resultDiv.innerHTML = '🤢';
    }
});

clearBtn.addEventListener('click', clearPot);

// --- Modals Logic ---
recipeBookBtn.addEventListener('click', () => {
    updateRecipeBook();
    recipeModal.style.display = 'block';
});

howToPlayBtn.addEventListener('click', () => {
    howToPlayModal.style.display = 'block';
});

closeRecipeBtn.addEventListener('click', () => recipeModal.style.display = 'none');
closeHowToPlayBtn.addEventListener('click', () => howToPlayModal.style.display = 'none');

window.addEventListener('click', (e) => {
    if (e.target == recipeModal || e.target == howToPlayModal) {
        recipeModal.style.display = 'none';
        howToPlayModal.style.display = 'none';
    }
});

function updateRecipeBook() {
    discoveredRecipesList.innerHTML = '';
    if (discoveredRecipes.size === 0) {
        discoveredRecipesList.innerHTML = '<li>Aún no has descubierto ninguna receta.</li>';
        return;
    }
    discoveredRecipes.forEach(recipe => {
        const li = document.createElement('li');
        li.textContent = recipe;
        discoveredRecipesList.appendChild(li);
    });
}

// --- Initial Setup ---
freeModeBtn.addEventListener('click', startFreeMode);
adventureModeBtn.addEventListener('click', startAdventureMode);
resetProgressBtn.addEventListener('click', resetProgress);
backToMenuBtn.addEventListener('click', showMenu);

document.addEventListener('DOMContentLoaded', setupLevelStreak);
