const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const pty = require('node-pty');
const session = require('express-session');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const path = require('path');
const fs = require('fs');
const Database = require('./database/db');
const LDAPAuth = require('./auth/ldap-auth');
const { initializeExerciseEnvironment } = require('./scripts/initialize-exercise-files');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const PORT = process.env.PORT || 3000;
const db = new Database();
const ldapAuth = new LDAPAuth({});

// Configuration pour proxy inverse Synology
// Permet à Express de faire confiance au reverse proxy pour les headers X-Forwarded-*
if (process.env.TRUST_PROXY === 'true') {
  app.set('trust proxy', 1);
}

// Middleware pour forcer HTTPS en production
app.use((req, res, next) => {
  // En production avec reverse proxy Synology
  if (process.env.NODE_ENV === 'production') {
    // Vérifier si la requête vient via HTTPS
    const isSecure = req.secure || req.headers['x-forwarded-proto'] === 'https';

    if (!isSecure) {
      // Rediriger vers HTTPS
      return res.redirect(301, `https://${req.headers.host}${req.url}`);
    }
  }
  next();
});

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({
  secret: process.env.SESSION_SECRET || 'bash-training-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    secure: process.env.NODE_ENV === 'production', // Cookie sécurisé (HTTPS uniquement) en production
    httpOnly: true, // Cookie non accessible via JavaScript
    sameSite: 'lax' // Protection CSRF
  }
}));

// Serve static files
app.use(express.static('public'));
app.use('/weeks', express.static('weeks'));

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (req.session.userId) {
    next();
  } else {
    res.status(401).json({ error: 'Authentication required' });
  }
};

// Routes
app.post('/api/register', async (req, res) => {
  try {
    const { username, password, email } = req.body;
    const userId = await db.createUser(username, password, email);
    res.json({ success: true, userId });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    let user = null;

    // Étape 1: Essayer l'authentification LDAP si activée
    if (ldapAuth.enabled) {
      try {
        const ldapUser = await ldapAuth.authenticate(username, password);
        if (ldapUser) {
          // Créer ou mettre à jour l'utilisateur dans la base de données
          const userId = await db.createOrUpdateLDAPUser(ldapUser);
          user = await db.getUserByUsername(username);
          console.log(`LDAP authentication successful for user: ${username}`);
        }
      } catch (ldapError) {
        console.error('LDAP authentication error:', ldapError.message);
        // Continuer vers l'authentification locale si LDAP échoue
      }
    }

    // Étape 2: Si pas d'authentification LDAP réussie, essayer l'authentification locale
    if (!user) {
      user = await db.authenticateUser(username, password);
      if (user) {
        console.log(`Local authentication successful for user: ${username}`);
      }
    }

    // Étape 3: Retourner le résultat
    if (user) {
      req.session.userId = user.id;
      req.session.username = user.username;
      req.session.role = user.role;
      req.session.authMethod = user.auth_method;
      res.json({
        success: true,
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
          displayName: user.display_name || user.username,
          authMethod: user.auth_method
        }
      });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

app.get('/api/current-user', requireAuth, (req, res) => {
  res.json({
    id: req.session.userId,
    username: req.session.username,
    role: req.session.role,
    authMethod: req.session.authMethod
  });
});

// Route de test LDAP (admin uniquement)
app.get('/api/ldap/test', requireAuth, async (req, res) => {
  try {
    // Vérifier que l'utilisateur est admin
    if (req.session.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const result = await ldapAuth.testConnection();
    res.json({
      ldapEnabled: ldapAuth.enabled,
      connectionTest: result,
      config: {
        url: ldapAuth.config.url,
        baseDN: ldapAuth.config.baseDN,
        userSearchBase: ldapAuth.config.userSearchBase,
        groupSearchBase: ldapAuth.config.groupSearchBase
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/weeks', requireAuth, async (req, res) => {
  try {
    const lang = req.query.lang || 'fr';
    const weeks = await db.getAllWeeks(lang);
    res.json(weeks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/week/:weekNumber', requireAuth, async (req, res) => {
  try {
    const lang = req.query.lang || 'fr';
    const week = await db.getWeek(req.params.weekNumber, lang);
    const exercises = await db.getExercisesForWeek(req.params.weekNumber, lang);
    res.json({ ...week, exercises });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/exercise/:exerciseId', requireAuth, async (req, res) => {
  try {
    const lang = req.query.lang || 'fr';
    const exercise = await db.getExercise(req.params.exerciseId, lang);

    // Initialize required files/directories for this exercise
    const userId = req.session.userId;
    const userDir = path.join(__dirname, 'user_terminals', String(userId));

    if (fs.existsSync(userDir)) {
      initializeExerciseEnvironment(userDir, req.params.exerciseId);
    }

    res.json(exercise);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/exercise/:exerciseId/submit', requireAuth, async (req, res) => {
  try {
    const { exerciseId } = req.params;
    const { answer, output } = req.body;
    const userId = req.session.userId;

    const exercise = await db.getExercise(exerciseId);
    const isCorrect = await db.validateExercise(exercise, answer, output);

    await db.recordAttempt(userId, exerciseId, isCorrect, answer);

    if (isCorrect) {
      await db.markExerciseComplete(userId, exerciseId);
    }

    res.json({ correct: isCorrect, feedback: exercise.feedback });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/progress', requireAuth, async (req, res) => {
  try {
    const userId = req.session.userId;
    const progress = await db.getUserProgress(userId);
    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/progress/week/:weekNumber', requireAuth, async (req, res) => {
  try {
    const userId = req.session.userId;
    const weekNumber = req.params.weekNumber;
    const lang = req.query.lang || 'fr';
    const progress = await db.getWeekProgress(userId, weekNumber, lang);
    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin routes for instructor dashboard
app.get('/api/admin/students', requireAuth, async (req, res) => {
  try {
    // TODO: Add admin role check
    const students = await db.getAllStudents();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/admin/student/:userId/progress', requireAuth, async (req, res) => {
  try {
    // TODO: Add admin role check
    const progress = await db.getUserProgress(req.params.userId);
    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// WebSocket for terminal emulation
const terminals = new Map();

wss.on('connection', (ws, req) => {
  console.log('New WebSocket connection');

  let term;
  let terminalId = Date.now().toString();

  ws.on('message', (message) => {
    const data = JSON.parse(message);

    if (data.type === 'init') {
      // Create a sandboxed terminal environment
      const userDir = path.join(__dirname, 'user_terminals', String(data.userId || 'guest'));

      if (!fs.existsSync(userDir)) {
        fs.mkdirSync(userDir, { recursive: true });
      }

      term = pty.spawn('bash', ['--noprofile', '--norc'], {
        name: 'xterm-color',
        cols: data.cols || 80,
        rows: data.rows || 24,
        cwd: userDir,
        env: {
          ...process.env,
          TERM: 'xterm-256color',
          PS1: '\\[\\033[01;32m\\]student@training\\[\\033[00m\\]:\\[\\033[01;34m\\]\\w\\[\\033[00m\\]\\$ '
        }
      });

      terminals.set(terminalId, term);

      term.on('data', (data) => {
        try {
          ws.send(JSON.stringify({ type: 'output', data }));
        } catch (e) {
          // Socket closed
        }
      });

      term.on('exit', () => {
        terminals.delete(terminalId);
      });

      ws.send(JSON.stringify({ type: 'ready', terminalId }));
    } else if (data.type === 'input') {
      if (term) {
        term.write(data.data);
      }
    } else if (data.type === 'resize') {
      if (term) {
        term.resize(data.cols, data.rows);
      }
    }
  });

  ws.on('close', () => {
    if (term) {
      term.kill();
      terminals.delete(terminalId);
    }
  });
});

// Start server
server.listen(PORT, () => {
  console.log(`Bash/SLURM Training Server running on http://localhost:${PORT}`);
  db.initialize().catch(console.error);
});
