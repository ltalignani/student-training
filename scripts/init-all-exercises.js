#!/usr/bin/env node
/**
 * Script d'initialisation complète de tous les exercices
 * Exécute tous les scripts de seeding dans le bon ordre
 *
 * Usage: node scripts/init-all-exercises.js
 */

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('╔════════════════════════════════════════════════════════════╗');
console.log('║  Initialisation Complète - Formation Bash & SLURM         ║');
console.log('╚════════════════════════════════════════════════════════════╝');
console.log('');

const scriptsDir = __dirname;
const dbPath = path.join(__dirname, '../database/training.db');

// Vérifier si la DB existe déjà
const dbExists = fs.existsSync(dbPath);
if (dbExists) {
    console.log('⚠️  Base de données existante détectée');
    console.log('   Elle sera réinitialisée avec tous les exercices');
    console.log('');
}

const scripts = [
    {
        name: 'seed-exercises.js',
        description: 'Semaines 1-3 (base: 12 exercices/semaine)',
        exercises: '36 exercices'
    },
    {
        name: 'seed-advanced-exercises.js',
        description: 'Semaines 4-8 (12 exercices/semaine)',
        exercises: '60 exercices'
    },
    {
        name: 'add-30-exercises-per-week.js',
        description: 'Compléter semaine 1 (18 exercices supplémentaires)',
        exercises: '+18 exercices'
    },
    {
        name: 'add-weeks-2-3.js',
        description: 'Compléter semaines 2-3 (18 exercices/semaine)',
        exercises: '+36 exercices'
    }
];

let totalTime = 0;
const startTime = Date.now();

scripts.forEach((script, index) => {
    console.log(`[${index + 1}/${scripts.length}] ${script.name}`);
    console.log(`    ${script.description}`);
    console.log(`    Ajout: ${script.exercises}`);

    const scriptPath = path.join(scriptsDir, script.name);
    const scriptStartTime = Date.now();

    try {
        execSync(`node "${scriptPath}"`, {
            stdio: 'inherit',
            cwd: path.join(scriptsDir, '..')
        });

        const scriptTime = ((Date.now() - scriptStartTime) / 1000).toFixed(1);
        console.log(`    ✅ Terminé en ${scriptTime}s`);
        console.log('');
    } catch (error) {
        console.error(`    ❌ Erreur lors de l'exécution de ${script.name}`);
        console.error(error.message);
        process.exit(1);
    }
});

totalTime = ((Date.now() - startTime) / 1000).toFixed(1);

console.log('═══════════════════════════════════════════════════════════');
console.log('✅ Initialisation terminée avec succès !');
console.log('═══════════════════════════════════════════════════════════');
console.log('');
console.log('📊 Résumé:');
console.log('   • Semaine 1: 30 exercices');
console.log('   • Semaine 2: 30 exercices');
console.log('   • Semaine 3: 30 exercices');
console.log('   • Semaines 4-8: 60 exercices (12/semaine)');
console.log('   ─────────────────────────────');
console.log('   • TOTAL: 150 exercices');
console.log('');
console.log(`⏱️  Temps total: ${totalTime}s`);
console.log('');
console.log('🚀 Démarrez le serveur avec: npm start');
console.log('');
