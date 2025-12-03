// Application state
let currentUser = null;
let currentWeek = null;
let currentExercise = null;
let terminal = null;
let terminalWs = null;
let terminalOutput = '';
let currentCommand = '';
let commandHistory = [];

// Authentication
function showTab(tab) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const tabBtns = document.querySelectorAll('.tab-btn');

    tabBtns.forEach(btn => btn.classList.remove('active'));

    if (tab === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        tabBtns[0].classList.add('active');
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        tabBtns[1].classList.add('active');
    }
}

document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (data.success) {
            currentUser = data.user;
            showMainScreen();
        } else {
            document.getElementById('login-error').textContent = data.error;
        }
    } catch (error) {
        document.getElementById('login-error').textContent = 'Erreur de connexion';
    }
});

document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('register-username').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    try {
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, email })
        });

        const data = await response.json();

        if (data.success) {
            showTab('login');
            document.getElementById('login-error').textContent = '';
            alert(t('register.success'));
        } else {
            document.getElementById('register-error').textContent = data.error;
        }
    } catch (error) {
        document.getElementById('register-error').textContent = 'Erreur lors de l\'inscription';
    }
});

async function logout() {
    await fetch('/api/logout', { method: 'POST' });
    currentUser = null;
    document.getElementById('login-screen').style.display = 'block';
    document.getElementById('main-screen').style.display = 'none';
    if (terminalWs) {
        terminalWs.close();
    }
}

// Main screen
async function showMainScreen() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('main-screen').style.display = 'block';
    document.getElementById('username-display').textContent = currentUser.username;

    await loadWeeks();
    await loadProgress();
}

// Load weeks
async function loadWeeks() {
    try {
        const lang = localStorage.getItem('language') || 'fr';
        const response = await fetch(`/api/weeks?lang=${lang}`);
        const weeks = await response.json();

        const weeksList = document.getElementById('weeks-list');
        weeksList.innerHTML = '';

        weeks.forEach(week => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = '#';
            a.textContent = `${t('week.prefix')} ${week.week_number}: ${week.title}`;
            a.onclick = (e) => {
                e.preventDefault();
                loadWeek(week.week_number);
            };

            li.appendChild(a);
            weeksList.appendChild(li);
        });

        if (weeks.length > 0) {
            loadWeek(weeks[0].week_number);
        }
    } catch (error) {
        console.error('Error loading weeks:', error);
    }
}

// Load progress
async function loadProgress() {
    try {
        const response = await fetch('/api/progress');
        const progress = await response.json();

        let totalExercises = 0;
        let completedExercises = 0;
        let totalPoints = 0;
        let earnedPoints = 0;

        progress.forEach(week => {
            totalExercises += week.total_exercises || 0;
            completedExercises += week.completed_exercises || 0;
            totalPoints += week.total_points || 0;
            earnedPoints += week.points_earned || 0;
        });

        const percentage = totalExercises > 0 ? Math.round((completedExercises / totalExercises) * 100) : 0;

        const progressDiv = document.getElementById('overall-progress');
        progressDiv.innerHTML = `
            <div class="progress-bar">
                <div class="progress-bar-fill" style="width: ${percentage}%">
                    ${percentage}%
                </div>
            </div>
            <p style="margin-top: 10px; font-size: 14px; color: #7f8c8d;">
                ${completedExercises} / ${totalExercises} ${t('progress.exercises')}<br>
                ${earnedPoints} / ${totalPoints} ${t('progress.points')}
            </p>
        `;
    } catch (error) {
        console.error('Error loading progress:', error);
    }
}

// Load week
let loadingWeek = false;
async function loadWeek(weekNumber) {
    if (loadingWeek) return;
    loadingWeek = true;

    try {
        currentWeek = weekNumber;

        // Update active week in sidebar
        document.querySelectorAll('.week-nav a').forEach(a => a.classList.remove('active'));
        document.querySelectorAll('.week-nav a')[weekNumber - 1]?.classList.add('active');

        const lang = localStorage.getItem('language') || 'fr';
        const response = await fetch(`/api/week/${weekNumber}?lang=${lang}`);
        const week = await response.json();

        document.getElementById('week-title').textContent = `${t('week.prefix')} ${week.week_number}: ${week.title}`;
        document.getElementById('week-description').innerHTML = `<p>${week.description}</p>`;
        document.getElementById('week-content').innerHTML = week.content || '';

        // Load exercises
        const exercisesList = document.getElementById('exercises-list');
        exercisesList.innerHTML = '';

        const progressResponse = await fetch(`/api/progress/week/${weekNumber}?lang=${lang}`);
        const exercises = await progressResponse.json();

        exercises.forEach(exercise => {
            const card = document.createElement('div');
            card.className = `exercise-card ${exercise.completed ? 'completed' : ''}`;
            card.onclick = () => loadExercise(exercise.id);

            card.innerHTML = `
                <h4>${exercise.title}</h4>
                <p>${exercise.description}</p>
                <div class="exercise-card-meta">
                    <span class="badge ${exercise.difficulty}">${t('difficulty.' + exercise.difficulty)}</span>
                    <span class="badge points">${exercise.points} ${t('exercise.points')}</span>
                    ${exercise.completed ? `<span class="badge completed">${t('exercise.completed')}</span>` : ''}
                </div>
                ${exercise.attempts > 0 ? `<p style="margin-top: 10px; font-size: 12px; color: #7f8c8d;">${exercise.attempts} ${t('exercise.attempts')}</p>` : ''}
            `;

            exercisesList.appendChild(card);
        });

        // Show week view
        document.getElementById('week-view').style.display = 'block';
        document.getElementById('exercise-view').style.display = 'none';
    } catch (error) {
        console.error('Error loading week:', error);
    } finally {
        loadingWeek = false;
    }
}

// Load exercise
async function loadExercise(exerciseId) {
    try {
        currentExercise = exerciseId;

        const lang = localStorage.getItem('language') || 'fr';
        const response = await fetch(`/api/exercise/${exerciseId}?lang=${lang}`);
        const exercise = await response.json();

        document.getElementById('exercise-title').textContent = exercise.title;
        document.getElementById('exercise-difficulty').textContent = t('difficulty.' + exercise.difficulty);
        document.getElementById('exercise-difficulty').className = `badge ${exercise.difficulty}`;
        document.getElementById('exercise-points').textContent = `${exercise.points} ${t('exercise.points')}`;
        document.getElementById('exercise-points').className = 'badge points';

        document.getElementById('exercise-description').innerHTML = `<p>${exercise.description}</p>`;
        document.getElementById('exercise-instructions').innerHTML = exercise.instructions;

        if (exercise.hints) {
            document.getElementById('exercise-hints').innerHTML = `<strong>Indice:</strong><br>${exercise.hints}`;
        }

        // Setup terminal
        initTerminal();

        // Create exercise files if any
        if (exercise.files && exercise.files.length > 0) {
            setTimeout(() => {
                exercise.files.forEach(file => {
                    const command = `cat > ${file.filename} << 'EXERCISE_EOF'\n${file.content}\nEXERCISE_EOF\n`;
                    if (terminalWs && terminalWs.readyState === WebSocket.OPEN) {
                        terminalWs.send(JSON.stringify({ type: 'input', data: command }));
                    }
                });
            }, 1000);
        }

        // Hide feedback
        document.getElementById('exercise-feedback').classList.remove('visible');
        document.getElementById('exercise-hints').classList.remove('visible');

        // Show exercise view
        document.getElementById('week-view').style.display = 'none';
        document.getElementById('exercise-view').style.display = 'block';
    } catch (error) {
        console.error('Error loading exercise:', error);
    }
}

// Terminal
function initTerminal() {
    if (terminal) {
        terminal.dispose();
    }

    if (terminalWs) {
        terminalWs.close();
    }

    terminal = new Terminal({
        cursorBlink: true,
        fontSize: 14,
        fontFamily: 'Menlo, Monaco, "Courier New", monospace',
        theme: {
            background: '#1e1e1e',
            foreground: '#f8f8f2',
            cursor: '#f8f8f2',
            black: '#000000',
            red: '#ff5555',
            green: '#50fa7b',
            yellow: '#f1fa8c',
            blue: '#bd93f9',
            magenta: '#ff79c6',
            cyan: '#8be9fd',
            white: '#bbbbbb',
            brightBlack: '#555555',
            brightRed: '#ff5555',
            brightGreen: '#50fa7b',
            brightYellow: '#f1fa8c',
            brightBlue: '#bd93f9',
            brightMagenta: '#ff79c6',
            brightCyan: '#8be9fd',
            brightWhite: '#ffffff'
        }
    });

    const fitAddon = new FitAddon.FitAddon();
    terminal.loadAddon(fitAddon);

    const terminalElement = document.getElementById('terminal');
    terminalElement.innerHTML = '';
    terminal.open(terminalElement);
    fitAddon.fit();

    // Focus terminal immediately
    setTimeout(() => terminal.focus(), 100);

    // WebSocket connection
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    terminalWs = new WebSocket(`${protocol}//${window.location.host}`);

    terminalWs.onopen = () => {
        console.log('WebSocket connection established');
        terminalWs.send(JSON.stringify({
            type: 'init',
            userId: currentUser.id,
            cols: terminal.cols,
            rows: terminal.rows
        }));
        // Focus terminal after connection
        terminal.focus();
    };

    terminalWs.onerror = (error) => {
        console.error('WebSocket error:', error);
    };

    terminalWs.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === 'output') {
            terminal.write(data.data);
            terminalOutput += data.data;
        }
    };

    terminal.onData((data) => {
        if (terminalWs && terminalWs.readyState === WebSocket.OPEN) {
            terminalWs.send(JSON.stringify({ type: 'input', data }));

            // Capture commands for validation
            if (data === '\r') {
                // Enter pressed - command completed
                commandHistory.push(currentCommand.trim());
                console.log('Command executed:', currentCommand);
                currentCommand = '';
            } else if (data === '\u007F') {
                // Backspace
                currentCommand = currentCommand.slice(0, -1);
            } else if (data === '\u0003') {
                // Ctrl+C - cancel command
                currentCommand = '';
            } else if (data.charCodeAt(0) >= 32 && data.charCodeAt(0) < 127) {
                // Printable character
                currentCommand += data;
            }
        }
    });

    terminal.onResize(({ cols, rows }) => {
        if (terminalWs && terminalWs.readyState === WebSocket.OPEN) {
            terminalWs.send(JSON.stringify({ type: 'resize', cols, rows }));
        }
    });

    terminalOutput = '';

    // Focus terminal when clicking on it
    terminalElement.addEventListener('click', () => {
        terminal.focus();
    });

    window.addEventListener('resize', () => {
        fitAddon.fit();
    });
}

function resetTerminal() {
    terminalOutput = '';
    currentCommand = '';
    commandHistory = [];
    initTerminal();
}

// Exercise actions
async function validateExercise() {
    if (!currentExercise) return;

    // Get the last command executed
    const lastCommand = commandHistory.length > 0 ? commandHistory[commandHistory.length - 1] : '';

    console.log('Validating exercise', currentExercise);
    console.log('Last command:', lastCommand);
    console.log('Command history:', commandHistory);
    console.log('Terminal output length:', terminalOutput.length);
    console.log('Terminal output (first 500 chars):', terminalOutput.substring(0, 500));

    try {
        const response = await fetch(`/api/exercise/${currentExercise}/submit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                answer: lastCommand,
                output: terminalOutput
            })
        });

        const result = await response.json();

        const feedbackDiv = document.getElementById('exercise-feedback');
        feedbackDiv.classList.remove('success', 'error');
        feedbackDiv.classList.add('visible');

        if (result.correct) {
            feedbackDiv.classList.add('success');
            feedbackDiv.innerHTML = `
                <strong>${t('feedback.success')}</strong><br>
                ${t('feedback.success.message')} ${result.feedback || ''}
            `;
            await loadProgress();
            await loadWeek(currentWeek);
        } else {
            feedbackDiv.classList.add('error');
            feedbackDiv.innerHTML = `
                <strong>${t('feedback.error')}</strong><br>
                ${result.feedback || t('feedback.error.message')}
            `;
        }
    } catch (error) {
        console.error('Error validating exercise:', error);
    }
}

function showHint() {
    document.getElementById('exercise-hints').classList.add('visible');
}

function backToWeek() {
    if (terminalWs) {
        terminalWs.close();
    }
    if (terminal) {
        terminal.dispose();
    }
    loadWeek(currentWeek);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Synchronize language selectors
    const savedLang = localStorage.getItem('language') || 'fr';
    const loginLangSelector = document.getElementById('login-language-selector');
    const mainLangSelector = document.getElementById('language-selector');

    if (loginLangSelector) loginLangSelector.value = savedLang;
    if (mainLangSelector) mainLangSelector.value = savedLang;

    // Check if already logged in
    fetch('/api/current-user')
        .then(response => response.json())
        .then(user => {
            if (user && user.id) {
                currentUser = user;
                showMainScreen();
            } else {
                // Not logged in, show login screen
                document.getElementById('login-screen').style.display = 'block';
                document.getElementById('main-screen').style.display = 'none';
            }
        })
        .catch(() => {
            // Not logged in, show login screen
            document.getElementById('login-screen').style.display = 'block';
            document.getElementById('main-screen').style.display = 'none';
        });
});
