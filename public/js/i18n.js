// Internationalization support
const translations = {
    fr: {
        // Login/Register
        'app.title': 'Formation Bash & SLURM',
        'app.subtitle': 'Système d\'apprentissage interactif pour clusters HPC',
        'login.tab': 'Connexion',
        'register.tab': 'Inscription',
        'login.username': 'Nom d\'utilisateur',
        'login.password': 'Mot de passe',
        'login.email': 'Email',
        'login.submit': 'Se connecter',
        'register.submit': 'S\'inscrire',
        'logout': 'Déconnexion',
        'login.error': 'Erreur de connexion',
        'register.success': 'Inscription réussie ! Vous pouvez maintenant vous connecter.',
        'register.error': 'Erreur lors de l\'inscription',

        // Main Screen
        'progress.overall': 'Progression globale',
        'weeks.title': 'Semaines',
        'week.prefix': 'Semaine',
        'exercises.title': 'Exercices',
        'back.to.week': '← Retour à la semaine',

        // Exercise
        'exercise.completed': '✓ Complété',
        'exercise.points': 'pts',
        'exercise.attempts': 'tentative(s)',
        'exercise.hint': 'Indice',
        'exercise.hints': 'Indices',
        'exercise.validate': 'Valider',
        'exercise.reset': 'Réinitialiser',
        'terminal.interactive': 'Terminal interactif',

        // Difficulty
        'difficulty.facile': 'facile',
        'difficulty.moyen': 'moyen',
        'difficulty.difficile': 'difficile',

        // Feedback
        'feedback.success': '✓ Excellent !',
        'feedback.success.message': 'Exercice complété avec succès.',
        'feedback.error': '✗ Pas tout à fait...',
        'feedback.error.message': 'Réessayez. Vous pouvez demander un indice si besoin.',

        // Progress
        'progress.exercises': 'exercices complétés',
        'progress.points': 'points'
    },
    en: {
        // Login/Register
        'app.title': 'Bash & SLURM Training',
        'app.subtitle': 'Interactive learning system for HPC clusters',
        'login.tab': 'Login',
        'register.tab': 'Register',
        'login.username': 'Username',
        'login.password': 'Password',
        'login.email': 'Email',
        'login.submit': 'Login',
        'register.submit': 'Register',
        'logout': 'Logout',
        'login.error': 'Login error',
        'register.success': 'Registration successful! You can now login.',
        'register.error': 'Registration error',

        // Main Screen
        'progress.overall': 'Overall Progress',
        'weeks.title': 'Weeks',
        'week.prefix': 'Week',
        'exercises.title': 'Exercises',
        'back.to.week': '← Back to week',

        // Exercise
        'exercise.completed': '✓ Completed',
        'exercise.points': 'pts',
        'exercise.attempts': 'attempt(s)',
        'exercise.hint': 'Hint',
        'exercise.hints': 'Hints',
        'exercise.validate': 'Validate',
        'exercise.reset': 'Reset',
        'terminal.interactive': 'Interactive Terminal',

        // Difficulty
        'difficulty.facile': 'easy',
        'difficulty.moyen': 'medium',
        'difficulty.difficile': 'hard',

        // Feedback
        'feedback.success': '✓ Excellent!',
        'feedback.success.message': 'Exercise completed successfully.',
        'feedback.error': '✗ Not quite...',
        'feedback.error.message': 'Try again. You can ask for a hint if needed.',

        // Progress
        'progress.exercises': 'exercises completed',
        'progress.points': 'points'
    }
};

let currentLanguage = localStorage.getItem('language') || 'fr';

function t(key) {
    return translations[currentLanguage][key] || key;
}

function setLanguage(lang) {
    if (translations[lang]) {
        currentLanguage = lang;
        localStorage.setItem('language', lang);

        // Synchronize all language selectors
        const selectors = ['login-language-selector', 'language-selector'];
        selectors.forEach(id => {
            const selector = document.getElementById(id);
            if (selector) selector.value = lang;
        });

        updatePageLanguage();

        // Reload content if we're on the main screen
        if (typeof loadWeeks === 'function' && document.getElementById('main-screen').style.display !== 'none') {
            loadWeeks();
            if (typeof currentWeek !== 'undefined' && currentWeek) {
                loadWeek(currentWeek);
            }
        }
    }
}

function updatePageLanguage() {
    // Update static elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (element.placeholder !== undefined) {
            element.placeholder = t(key);
        } else {
            element.textContent = t(key);
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = currentLanguage;
}

// Initialize language on load
document.addEventListener('DOMContentLoaded', () => {
    updatePageLanguage();
});
