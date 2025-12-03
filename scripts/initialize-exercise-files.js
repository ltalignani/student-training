#!/usr/bin/env node

/**
 * Script pour initialiser les fichiers et répertoires requis pour chaque exercice
 * Utilisé par le serveur pour préparer l'environnement de l'étudiant
 */

const fs = require('fs');
const path = require('path');

// Import des requirements depuis analyze-exercise-requirements.js
const { exerciseRequirements } = require('./analyze-exercise-requirements');

/**
 * Initialise les fichiers/répertoires pour un exercice donné
 * @param {string} userDir - Chemin du répertoire de l'utilisateur
 * @param {number} exerciseId - ID de l'exercice
 * @returns {boolean} - Succès ou échec
 */
function initializeExerciseEnvironment(userDir, exerciseId) {
  const requirements = exerciseRequirements[exerciseId];

  if (!requirements || requirements.issue) {
    // Pas de fichiers requis ou exercice avec problème de validation
    return true;
  }

  try {
    // Créer les répertoires
    if (requirements.directories) {
      for (const dir of requirements.directories) {
        const dirPath = path.join(userDir, dir);
        if (!fs.existsSync(dirPath)) {
          fs.mkdirSync(dirPath, { recursive: true });
          console.log(`[Ex${exerciseId}] Created directory: ${dir}`);
        }
      }
    }

    // Créer les fichiers
    if (requirements.files) {
      for (const file of requirements.files) {
        const filePath = path.join(userDir, file);
        const fileDir = path.dirname(filePath);

        // S'assurer que le répertoire parent existe
        if (!fs.existsSync(fileDir)) {
          fs.mkdirSync(fileDir, { recursive: true });
        }

        // Créer le fichier avec contenu par défaut ou vide
        if (!fs.existsSync(filePath)) {
          let content = '';

          // Chercher le contenu spécifique pour ce fichier
          if (requirements.content) {
            content = requirements.content;
          } else {
            // Contenu par défaut basé sur le nom
            content = `Default content for ${path.basename(file)}\n`;
          }

          fs.writeFileSync(filePath, content, 'utf8');
          console.log(`[Ex${exerciseId}] Created file: ${file}`);
        }
      }
    }

    return true;
  } catch (error) {
    console.error(`[Ex${exerciseId}] Error initializing environment:`, error.message);
    return false;
  }
}

/**
 * Nettoie l'environnement de l'utilisateur (remet à zéro)
 * @param {string} userDir - Chemin du répertoire de l'utilisateur
 */
function cleanUserEnvironment(userDir) {
  if (fs.existsSync(userDir)) {
    // Supprimer tous les fichiers et sous-répertoires
    const items = fs.readdirSync(userDir);
    for (const item of items) {
      // Ne pas supprimer les fichiers cachés système
      if (item.startsWith('.')) continue;

      const itemPath = path.join(userDir, item);
      const stats = fs.statSync(itemPath);

      if (stats.isDirectory()) {
        fs.rmSync(itemPath, { recursive: true, force: true });
      } else {
        fs.unlinkSync(itemPath);
      }
    }
    console.log(`Cleaned user environment: ${userDir}`);
  }
}

/**
 * Initialise tous les fichiers pour les semaines 1-3 dans un répertoire utilisateur
 * Utilisé pour les tests
 */
function initializeAllExercises(userDir) {
  console.log(`\n🔧 Initializing all exercise files in: ${userDir}\n`);

  let successCount = 0;
  let totalCount = 0;

  for (const exerciseId of Object.keys(exerciseRequirements)) {
    totalCount++;
    if (initializeExerciseEnvironment(userDir, exerciseId)) {
      successCount++;
    }
  }

  console.log(`\n✅ Initialized ${successCount}/${totalCount} exercises successfully`);
}

// Export pour utilisation dans server.js
module.exports = {
  initializeExerciseEnvironment,
  cleanUserEnvironment,
  exerciseRequirements
};

// Si exécuté directement, initialiser pour un test
if (require.main === module) {
  const testDir = path.join(__dirname, '..', 'user_terminals', 'test');

  if (!fs.existsSync(testDir)) {
    fs.mkdirSync(testDir, { recursive: true });
  }

  initializeAllExercises(testDir);
  console.log(`\n📂 Test environment created at: ${testDir}`);
  console.log('You can now test exercises manually.');
}
