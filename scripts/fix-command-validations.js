#!/usr/bin/env node

/**
 * Corrige tous les exercices qui utilisent 'regex' pour valider la COMMANDE
 * en les changeant vers 'command_regex'
 *
 * Les exercices des semaines 1-3 qui ont type='regex' devraient être command_regex
 * car ils valident la commande tapée, pas la sortie du terminal.
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../database/training.db');
const db = new sqlite3.Database(dbPath);

console.log('🔧 Correction des validations de commande\n');
console.log('================================================\n');

async function getExercisesWithRegex() {
  return new Promise((resolve, reject) => {
    db.all(
      `SELECT id, week_number, exercise_number, title, validation_type, validation_data
       FROM exercises
       WHERE validation_type = 'regex'
       AND week_number <= 3
       ORDER BY week_number, exercise_number`,
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
}

async function updateToCommandRegex(id) {
  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE exercises SET validation_type = 'command_regex' WHERE id = ?`,
      [id],
      (err) => {
        if (err) reject(err);
        else resolve();
      }
    );
  });
}

async function fixAll() {
  try {
    const exercises = await getExercisesWithRegex();

    if (exercises.length === 0) {
      console.log('✅ Aucun exercice à corriger (tous sont déjà command_regex)');
      db.close();
      return;
    }

    console.log(`📝 ${exercises.length} exercices à corriger :\n`);

    for (const ex of exercises) {
      const data = JSON.parse(ex.validation_data);
      console.log(`   Ex ${ex.week_number}-${ex.exercise_number}: ${ex.title}`);
      console.log(`      Pattern: ${data.pattern}`);
      console.log(`      ${ex.validation_type} → command_regex`);

      await updateToCommandRegex(ex.id);
      console.log(`      ✅ Corrigé\n`);
    }

    console.log('================================================');
    console.log(`✅ ${exercises.length} exercices corrigés avec succès !`);
    console.log('\nℹ️  Les exercices valident maintenant la COMMANDE tapée,');
    console.log('   pas la SORTIE du terminal.\n');

  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    db.close();
  }
}

fixAll();
