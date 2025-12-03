const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const path = require('path');
const { exec } = require('child_process');
const fs = require('fs');

class Database {
  constructor(dbPath = './database/training.db') {
    this.dbPath = dbPath;
    this.db = null;
  }

  async initialize() {
    return new Promise((resolve, reject) => {
      this.db = new sqlite3.Database(this.dbPath, (err) => {
        if (err) {
          reject(err);
        } else {
          console.log('Connected to SQLite database');
          this.createTables().then(resolve).catch(reject);
        }
      });
    });
  }

  async createTables() {
    const tables = `
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT,
        role TEXT DEFAULT 'student',
        auth_method TEXT DEFAULT 'local',
        ldap_dn TEXT,
        display_name TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_login_at DATETIME
      );

      CREATE TABLE IF NOT EXISTS weeks (
        week_number INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        content TEXT,
        is_active BOOLEAN DEFAULT 1
      );

      CREATE TABLE IF NOT EXISTS exercises (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        week_number INTEGER NOT NULL,
        exercise_number INTEGER NOT NULL,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        instructions TEXT NOT NULL,
        hints TEXT,
        validation_type TEXT NOT NULL,
        validation_data TEXT,
        expected_output TEXT,
        points INTEGER DEFAULT 10,
        difficulty TEXT DEFAULT 'medium',
        FOREIGN KEY (week_number) REFERENCES weeks(week_number)
      );

      CREATE TABLE IF NOT EXISTS user_progress (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        exercise_id INTEGER NOT NULL,
        completed BOOLEAN DEFAULT 0,
        attempts INTEGER DEFAULT 0,
        first_completed_at DATETIME,
        last_attempt_at DATETIME,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (exercise_id) REFERENCES exercises(id),
        UNIQUE(user_id, exercise_id)
      );

      CREATE TABLE IF NOT EXISTS attempt_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        exercise_id INTEGER NOT NULL,
        answer TEXT,
        correct BOOLEAN NOT NULL,
        attempted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (exercise_id) REFERENCES exercises(id)
      );

      CREATE TABLE IF NOT EXISTS exercise_files (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        exercise_id INTEGER NOT NULL,
        filename TEXT NOT NULL,
        content TEXT NOT NULL,
        file_type TEXT DEFAULT 'text',
        FOREIGN KEY (exercise_id) REFERENCES exercises(id)
      );
    `;

    return new Promise((resolve, reject) => {
      this.db.exec(tables, (err) => {
        if (err) reject(err);
        else {
          console.log('Database tables created');
          resolve();
        }
      });
    });
  }

  async createUser(username, password, email) {
    const hash = await bcrypt.hash(password, 10);
    return new Promise((resolve, reject) => {
      this.db.run(
        'INSERT INTO users (username, email, password_hash, auth_method) VALUES (?, ?, ?, ?)',
        [username, email, hash, 'local'],
        function(err) {
          if (err) reject(err);
          else resolve(this.lastID);
        }
      );
    });
  }

  async createOrUpdateLDAPUser(ldapUserInfo) {
    return new Promise((resolve, reject) => {
      // Vérifier si l'utilisateur existe déjà
      this.db.get(
        'SELECT * FROM users WHERE username = ?',
        [ldapUserInfo.username],
        (err, existingUser) => {
          if (err) {
            return reject(err);
          }

          if (existingUser) {
            // Mettre à jour l'utilisateur existant
            this.db.run(
              `UPDATE users SET
                email = ?,
                role = ?,
                ldap_dn = ?,
                display_name = ?,
                auth_method = 'ldap',
                last_login_at = CURRENT_TIMESTAMP
              WHERE username = ?`,
              [
                ldapUserInfo.email,
                ldapUserInfo.role,
                ldapUserInfo.dn,
                ldapUserInfo.displayName,
                ldapUserInfo.username
              ],
              (err) => {
                if (err) reject(err);
                else resolve(existingUser.id);
              }
            );
          } else {
            // Créer un nouvel utilisateur
            this.db.run(
              `INSERT INTO users (username, email, role, auth_method, ldap_dn, display_name, last_login_at)
               VALUES (?, ?, ?, 'ldap', ?, ?, CURRENT_TIMESTAMP)`,
              [
                ldapUserInfo.username,
                ldapUserInfo.email,
                ldapUserInfo.role,
                ldapUserInfo.dn,
                ldapUserInfo.displayName
              ],
              function(err) {
                if (err) reject(err);
                else resolve(this.lastID);
              }
            );
          }
        }
      );
    });
  }

  async authenticateUser(username, password) {
    return new Promise((resolve, reject) => {
      this.db.get(
        'SELECT * FROM users WHERE username = ?',
        [username],
        async (err, user) => {
          if (err) {
            reject(err);
          } else if (!user) {
            resolve(null);
          } else {
            // Vérifier la méthode d'authentification
            if (user.auth_method === 'ldap') {
              // Ne pas permettre l'auth locale pour les utilisateurs LDAP
              resolve(null);
            } else {
              // Authentification locale
              const match = await bcrypt.compare(password, user.password_hash);
              if (match) {
                // Mettre à jour last_login_at
                this.db.run(
                  'UPDATE users SET last_login_at = CURRENT_TIMESTAMP WHERE id = ?',
                  [user.id]
                );
              }
              resolve(match ? user : null);
            }
          }
        }
      );
    });
  }

  async getUserByUsername(username) {
    return new Promise((resolve, reject) => {
      this.db.get(
        'SELECT * FROM users WHERE username = ?',
        [username],
        (err, user) => {
          if (err) reject(err);
          else resolve(user);
        }
      );
    });
  }

  async getAllWeeks(lang = 'fr') {
    return new Promise((resolve, reject) => {
      this.db.all(
        'SELECT * FROM weeks WHERE is_active = 1 ORDER BY week_number',
        [],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows.map(row => this._translateRow(row, lang)));
        }
      );
    });
  }

  _translateRow(row, lang) {
    if (lang === 'en') {
      return {
        ...row,
        title: row.title_en || row.title,
        description: row.description_en || row.description,
        content: row.content_en || row.content,
        instructions: row.instructions_en || row.instructions,
        hints: row.hints_en || row.hints
      };
    }
    return row;
  }

  async getWeek(weekNumber, lang = 'fr') {
    return new Promise((resolve, reject) => {
      this.db.get(
        'SELECT * FROM weeks WHERE week_number = ?',
        [weekNumber],
        (err, row) => {
          if (err) reject(err);
          else resolve(this._translateRow(row, lang));
        }
      );
    });
  }

  async getExercisesForWeek(weekNumber, lang = 'fr') {
    return new Promise((resolve, reject) => {
      this.db.all(
        'SELECT * FROM exercises WHERE week_number = ? ORDER BY exercise_number',
        [weekNumber],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows.map(row => this._translateRow(row, lang)));
        }
      );
    });
  }

  async getExercise(exerciseId, lang = 'fr') {
    return new Promise((resolve, reject) => {
      this.db.get(
        'SELECT * FROM exercises WHERE id = ?',
        [exerciseId],
        async (err, row) => {
          if (err) {
            reject(err);
          } else {
            // Get associated files
            const files = await this.getExerciseFiles(exerciseId);
            resolve(this._translateRow({ ...row, files }, lang));
          }
        }
      );
    });
  }

  async getExerciseFiles(exerciseId) {
    return new Promise((resolve, reject) => {
      this.db.all(
        'SELECT * FROM exercise_files WHERE exercise_id = ?',
        [exerciseId],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  }

  async validateExercise(exercise, answer, output) {
    const validationType = exercise.validation_type;
    const validationData = JSON.parse(exercise.validation_data || '{}');

    console.log('Validating exercise:', exercise.id, exercise.title);
    console.log('Validation type:', validationType);
    console.log('Validation data:', validationData);
    console.log('Output received:', output ? output.substring(0, 200) : 'empty');

    let result;
    switch (validationType) {
      case 'command':
        result = this.validateCommand(validationData, answer);
        break;
      case 'command_regex':
        result = this.validateCommandRegex(validationData, answer);
        break;
      case 'output':
        result = this.validateOutput(validationData, output);
        break;
      case 'file_exists':
        result = this.validateFileExists(validationData, output);
        break;
      case 'file_content':
        result = this.validateFileContent(validationData, output);
        break;
      case 'regex':
        result = this.validateRegex(validationData, output);
        break;
      default:
        result = false;
    }

    console.log('Validation result:', result);
    return result;
  }

  validateCommand(validationData, answer) {
    const expected = validationData.expected_command;
    const alternatives = validationData.alternatives || [];

    // Normalize whitespace
    const normalized = answer.trim().replace(/\s+/g, ' ');

    if (normalized === expected.trim().replace(/\s+/g, ' ')) {
      return true;
    }

    for (const alt of alternatives) {
      if (normalized === alt.trim().replace(/\s+/g, ' ')) {
        return true;
      }
    }

    return false;
  }

  validateOutput(validationData, output) {
    const expected = validationData.expected_output;
    return output.trim().includes(expected.trim());
  }

  validateFileExists(validationData, output) {
    const filename = validationData.filename;
    return output.includes(filename);
  }

  validateFileContent(validationData, output) {
    const expectedContent = validationData.expected_content;
    return output.includes(expectedContent);
  }

  validateRegex(validationData, output) {
    const pattern = new RegExp(validationData.pattern, validationData.flags || '');
    return pattern.test(output);
  }

  validateCommandRegex(validationData, answer) {
    const pattern = new RegExp(validationData.pattern, validationData.flags || '');
    return pattern.test(answer);
  }

  async recordAttempt(userId, exerciseId, correct, answer) {
    return new Promise((resolve, reject) => {
      this.db.run(
        'INSERT INTO attempt_history (user_id, exercise_id, answer, correct) VALUES (?, ?, ?, ?)',
        [userId, exerciseId, answer, correct ? 1 : 0],
        function(err) {
          if (err) reject(err);
          else resolve(this.lastID);
        }
      );
    });
  }

  async markExerciseComplete(userId, exerciseId) {
    return new Promise((resolve, reject) => {
      this.db.run(
        `INSERT INTO user_progress (user_id, exercise_id, completed, attempts, first_completed_at, last_attempt_at)
         VALUES (?, ?, 1, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
         ON CONFLICT(user_id, exercise_id)
         DO UPDATE SET
           completed = 1,
           attempts = attempts + 1,
           last_attempt_at = CURRENT_TIMESTAMP,
           first_completed_at = COALESCE(first_completed_at, CURRENT_TIMESTAMP)`,
        [userId, exerciseId],
        (err) => {
          if (err) reject(err);
          else resolve();
        }
      );
    });
  }

  async getUserProgress(userId) {
    return new Promise((resolve, reject) => {
      this.db.all(
        `SELECT
          w.week_number,
          w.title as week_title,
          COUNT(e.id) as total_exercises,
          COUNT(CASE WHEN up.completed = 1 THEN 1 END) as completed_exercises,
          SUM(CASE WHEN up.completed = 1 THEN e.points ELSE 0 END) as points_earned,
          SUM(e.points) as total_points
         FROM weeks w
         LEFT JOIN exercises e ON w.week_number = e.week_number
         LEFT JOIN user_progress up ON e.id = up.exercise_id AND up.user_id = ?
         WHERE w.is_active = 1
         GROUP BY w.week_number, w.title
         ORDER BY w.week_number`,
        [userId],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  }

  async getWeekProgress(userId, weekNumber, lang = 'fr') {
    return new Promise((resolve, reject) => {
      this.db.all(
        `SELECT
          e.*,
          up.completed,
          up.attempts,
          up.first_completed_at,
          up.last_attempt_at
         FROM exercises e
         LEFT JOIN user_progress up ON e.id = up.exercise_id AND up.user_id = ?
         WHERE e.week_number = ?
         ORDER BY e.exercise_number`,
        [userId, weekNumber],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows.map(row => this._translateRow(row, lang)));
        }
      );
    });
  }

  async getAllStudents() {
    return new Promise((resolve, reject) => {
      this.db.all(
        `SELECT
          u.id,
          u.username,
          u.email,
          u.created_at,
          COUNT(DISTINCT up.exercise_id) as exercises_completed,
          SUM(CASE WHEN up.completed = 1 THEN e.points ELSE 0 END) as total_points
         FROM users u
         LEFT JOIN user_progress up ON u.id = up.user_id AND up.completed = 1
         LEFT JOIN exercises e ON up.exercise_id = e.id
         WHERE u.role = 'student'
         GROUP BY u.id, u.username, u.email, u.created_at
         ORDER BY total_points DESC`,
        [],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  }
}

module.exports = Database;
