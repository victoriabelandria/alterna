// Loading screen
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    // Hide loading screen after everything is loaded
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        // Remove from DOM after fade out
        setTimeout(() => {
            loadingScreen.remove();
        }, 600);
    }, 7000); // Small delay to ensure smooth transition
});

// Custom cursor
document.addEventListener('DOMContentLoaded', () => {
    // Create cursor element
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);
    
    // Track mouse movement with better performance
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Use requestAnimationFrame for smooth animation
    function updateCursor() {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
        requestAnimationFrame(updateCursor);
    }
    updateCursor();
});

// Quiz state management
let quizData = {
    transformationPace: null,
    comfortLevel: 50,
    changeComfort: null,
    permanence: null,
    features: []
};

// Splash screen: Auto-transition to welcome after loading screen + spline time
window.addEventListener('DOMContentLoaded', () => {
    // Handle splash screen transition
    // 7000ms (loading) + 7000ms (spline display) = 14000ms total
    setTimeout(() => {
        hideScreen('splash');
        showScreen('welcome');
    }, 14000);
});

// Start quiz - transition from welcome to first question
function startQuiz() {
    hideScreen('welcome');
    showScreen('quiz-1');
}

// Skip quiz - go straight to products (placeholder for now)
function skipQuiz() {
    sessionStorage.setItem('quizCompleted', 'true');
    alert('Skipping to products page (to be built next!)');
    // Later: window.location.href = 'products.html';
}

// Select single option (for questions 1, 3, 4)
function selectOption(questionNum, value, button) {
    // Remove selected class from all buttons in this question
    const allButtons = button.parentElement.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.classList.remove('selected'));
    
    // Add selected class to clicked button
    button.classList.add('selected');
    
    // Store answer
    if (questionNum === 1) {
        quizData.transformationPace = value;
    } else if (questionNum === 3) {
        quizData.changeComfort = value;
    } else if (questionNum === 4) {
        quizData.permanence = value;
    }
}

// Toggle multi-select options (for question 5)
function toggleMultiSelect(button, value) {
    button.classList.toggle('selected');
    
    const index = quizData.features.indexOf(value);
    if (index > -1) {
        // Remove if already selected
        quizData.features.splice(index, 1);
    } else {
        // Add if not selected
        quizData.features.push(value);
    }
}

// Move to next question
function nextQuestion(nextNum) {
    // Store slider value for question 2
    if (nextNum === 3) {
        quizData.comfortLevel = document.getElementById('comfortSlider').value;
    }
    
    const currentScreen = document.querySelector('.screen.active');
    const currentId = currentScreen.id;
    
    hideScreen(currentId);
    showScreen(`quiz-${nextNum}`);
}

// Complete quiz
function completeQuiz() {
    // Save quiz data to sessionStorage
    sessionStorage.setItem('quizData', JSON.stringify(quizData));
    sessionStorage.setItem('quizCompleted', 'true');
    
    console.log('Quiz completed! Data:', quizData);
    
    hideScreen('quiz-5');
    showScreen('completion');
}

// View products (placeholder)
function viewProducts() {
    alert('Product catalog coming next! Your quiz data has been saved.');
    console.log('Saved quiz data:', JSON.parse(sessionStorage.getItem('quizData')));
    // Later: window.location.href = 'products.html';
}

// Helper functions for screen transitions
function hideScreen(screenId) {
    const screen = document.getElementById(screenId);
    screen.classList.remove('active');
}

function showScreen(screenId) {
    const screen = document.getElementById(screenId);
    screen.classList.add('active');
}

// Smooth transition to landing page
function transitionToLanding() {
    document.body.style.opacity = '0';

    setTimeout(() => {
        window.location.href = 'landing.html';
    }, 600);
}