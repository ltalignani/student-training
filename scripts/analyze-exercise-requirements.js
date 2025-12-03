#!/usr/bin/env node

/**
 * Analyse tous les exercices pour identifier les fichiers/répertoires requis
 */

const Database = require('../database/db');
const db = new Database();

// Fichiers et répertoires requis par exercice
const exerciseRequirements = {
  // Semaine 1
  10: {
    issue: "Pattern cherche cd /path mais instructions disent cd ~ ou cd",
    fix: "Changer validation pour accepter 'cd ~' ou 'cd' seul"
  },

  // Semaine 2
  13: {
    files: ['data.txt'],
    directories: ['backup'],
    description: "Copier data.txt vers backup/"
  },
  14: {
    files: ['oldname.txt'],
    description: "Renommer oldname.txt en newname.txt"
  },
  15: {
    files: ['temp.txt'],
    description: "Supprimer temp.txt"
  },
  16: {
    directories: ['project'],
    files: ['project/file1.txt', 'project/file2.txt'],
    description: "Copier récursivement project/ vers project_backup/"
  },
  18: {
    files: ['message.txt'],
    content: 'Ceci est un message de test.\nBienvenue dans la formation Bash!\n',
    description: "Afficher le contenu de message.txt"
  },
  19: {
    files: ['log.txt'],
    content: 'INFO: Application started\nERROR: Connection failed\nWARNING: Low memory\nERROR: File not found\nINFO: Process completed\n',
    description: "Chercher 'error' dans log.txt"
  },
  20: {
    files: ['fichier.txt'],
    content: 'Simple text file for testing permissions.\n',
    description: "Voir permissions avec ls -l fichier.txt"
  },
  21: {
    files: ['script.sh'],
    content: '#!/bin/bash\necho "Hello from script"\n',
    description: "Rendre script.sh exécutable"
  },
  22: {
    files: ['data.csv'],
    content: 'name,age,city\nAlice,25,Paris\nBob,30,London\nCharlie,35,New York\nDiana,28,Tokyo\nEve,32,Berlin\n',
    description: "Compter lignes de data.csv"
  },
  23: {
    files: ['app.log', 'error.log', 'access.log'],
    description: "Lister tous les *.log"
  },
  24: {
    directories: ['temp_dir'],
    files: ['temp_dir/file1.txt', 'temp_dir/file2.txt'],
    description: "Supprimer temp_dir/"
  },

  // Semaine 3
  27: {
    files: ['fichier.txt'],
    content: 'pattern test\nsome data\npattern found\nmore lines\n',
    description: "cat fichier.txt | grep 'pattern'"
  },
  28: {
    files: ['names.txt'],
    content: 'Zebra\nApple\nMango\nBanana\nCherry\n',
    description: "Trier names.txt"
  },
  29: {
    files: ['duplicates.txt'],
    content: 'apple\napple\nbanana\ncherry\ncherry\ncherry\ndate\n',
    description: "Supprimer doublons avec sort | uniq"
  },
  30: {
    files: ['longfile.txt'],
    content: Array.from({length: 20}, (_, i) => `Line ${i + 1}`).join('\n') + '\n',
    description: "Afficher premières/dernières lignes"
  },
  31: {
    files: ['countme.txt'],
    content: 'First line\nSecond line\nThird line\n',
    description: "Compter avec wc"
  },

  // NOUVEAUX EXERCICES (30/semaine)
  // Semaine 2
  133: {
    files: ['source.txt', 'dest.txt'],
    content: 'Ceci est le fichier source pour la copie.\n',
    description: "Copie verbeuse cp -v"
  },
  140: {
    files: ['file1.txt', 'file2.txt'],
    content: 'Fichier test pour suppression.\n',
    description: "rm verbeux"
  },

  // Semaine 3
  155: {
    files: ['file1.txt', 'file2.txt'],
    content: 'Contenu du premier fichier\nLigne 2\n',
    description: "Fusionner fichiers"
  },
  161: {
    files: ['data.csv'],
    // Déjà défini dans Ex 22, utilise le même
    description: "Extraire colonne CSV"
  },
  164: {
    files: ['numbers.txt'],
    content: '100\n20\n3\n5000\n42\n8\n500\n15\n',
    description: "Tri numérique"
  }
};

function analyzeExercises() {
  console.log('📊 ANALYSE DES EXERCICES - Fichiers/Répertoires Requis\n');
  console.log('='.repeat(80));

  for (const [exerciseId, requirements] of Object.entries(exerciseRequirements)) {
    console.log(`\n🔹 Exercice ${exerciseId}`);

    if (requirements.issue) {
      console.log(`   ⚠️  PROBLÈME: ${requirements.issue}`);
      console.log(`   ✅ FIX: ${requirements.fix}`);
    } else {
      if (requirements.directories) {
        console.log(`   📁 Répertoires: ${requirements.directories.join(', ')}`);
      }
      if (requirements.files) {
        console.log(`   📄 Fichiers: ${requirements.files.join(', ')}`);
      }
      if (requirements.description) {
        console.log(`   💡 ${requirements.description}`);
      }
    }
  }

  console.log('\n' + '='.repeat(80));
  console.log('\n📈 STATISTIQUES:');
  const totalExercises = Object.keys(exerciseRequirements).length;
  const exercisesWithFiles = Object.values(exerciseRequirements).filter(r => r.files).length;
  const exercisesWithDirs = Object.values(exerciseRequirements).filter(r => r.directories).length;
  const exercisesWithIssues = Object.values(exerciseRequirements).filter(r => r.issue).length;

  console.log(`   Total exercices nécessitant des fichiers: ${totalExercises}`);
  console.log(`   Exercices avec fichiers: ${exercisesWithFiles}`);
  console.log(`   Exercices avec répertoires: ${exercisesWithDirs}`);
  console.log(`   Exercices avec problèmes: ${exercisesWithIssues}`);
}

// Export pour utilisation dans d'autres scripts
module.exports = { exerciseRequirements };

// Exécuter si appelé directement
if (require.main === module) {
  analyzeExercises();
}
