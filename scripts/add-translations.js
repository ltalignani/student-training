const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database', 'training.db');
const db = new sqlite3.Database(dbPath);

console.log('Adding translation columns to database...');

// Add English columns to weeks table
db.run(`ALTER TABLE weeks ADD COLUMN title_en TEXT`, (err) => {
  if (err && !err.message.includes('duplicate column')) {
    console.error('Error adding title_en to weeks:', err.message);
  }
});

db.run(`ALTER TABLE weeks ADD COLUMN description_en TEXT`, (err) => {
  if (err && !err.message.includes('duplicate column')) {
    console.error('Error adding description_en to weeks:', err.message);
  }
});

db.run(`ALTER TABLE weeks ADD COLUMN content_en TEXT`, (err) => {
  if (err && !err.message.includes('duplicate column')) {
    console.error('Error adding content_en to weeks:', err.message);
  }
});

// Add English columns to exercises table
db.run(`ALTER TABLE exercises ADD COLUMN title_en TEXT`, (err) => {
  if (err && !err.message.includes('duplicate column')) {
    console.error('Error adding title_en to exercises:', err.message);
  }
});

db.run(`ALTER TABLE exercises ADD COLUMN description_en TEXT`, (err) => {
  if (err && !err.message.includes('duplicate column')) {
    console.error('Error adding description_en to exercises:', err.message);
  }
});

db.run(`ALTER TABLE exercises ADD COLUMN instructions_en TEXT`, (err) => {
  if (err && !err.message.includes('duplicate column')) {
    console.error('Error adding instructions_en to exercises:', err.message);
  }
});

db.run(`ALTER TABLE exercises ADD COLUMN hints_en TEXT`, (err) => {
  if (err && !err.message.includes('duplicate column')) {
    console.error('Error adding hints_en to exercises:', err.message);
  }
});

// Rename French columns for clarity
setTimeout(() => {
  console.log('\nRenaming French columns...');

  // We'll use the existing columns as FR and copy to _en
  db.all(`SELECT * FROM weeks`, (err, weeks) => {
    if (err) {
      console.error('Error fetching weeks:', err);
      return;
    }

    console.log(`\nTranslating ${weeks.length} weeks...`);
    // For now, copy FR content to EN (will be manually translated later)
    weeks.forEach(week => {
      const titleEn = translateWeekTitle(week.title);
      const descEn = translateWeekDescription(week.description);
      const contentEn = translateWeekContent(week.content);

      db.run(
        `UPDATE weeks SET title_en = ?, description_en = ?, content_en = ? WHERE week_number = ?`,
        [titleEn, descEn, contentEn, week.week_number],
        (err) => {
          if (err) console.error(`Error updating week ${week.week_number}:`, err);
        }
      );
    });
  });

  db.all(`SELECT * FROM exercises`, (err, exercises) => {
    if (err) {
      console.error('Error fetching exercises:', err);
      return;
    }

    console.log(`Translating ${exercises.length} exercises...`);
    exercises.forEach(ex => {
      const titleEn = translateExerciseTitle(ex.title);
      const descEn = translateExerciseDescription(ex.description);
      const instrEn = translateInstructions(ex.instructions);
      const hintsEn = translateHints(ex.hints);

      db.run(
        `UPDATE exercises SET title_en = ?, description_en = ?, instructions_en = ?, hints_en = ? WHERE id = ?`,
        [titleEn, descEn, instrEn, hintsEn, ex.id],
        (err) => {
          if (err) console.error(`Error updating exercise ${ex.id}:`, err);
        }
      );
    });

    setTimeout(() => {
      console.log('\n✓ Translation columns added and populated!');
      console.log('Note: Automatic translations applied. Manual review recommended.');
      db.close();
    }, 2000);
  });
}, 500);

// Simple translation functions (basic mapping)
function translateWeekTitle(frTitle) {
  const translations = {
    'Introduction à Bash': 'Introduction to Bash',
    'Manipulation de fichiers': 'File Manipulation',
    'Redirection et Pipes': 'Redirection and Pipes',
    'Scripts Bash': 'Bash Scripts',
    'Introduction à SLURM': 'Introduction to SLURM',
    'Soumission de jobs SLURM': 'SLURM Job Submission',
    'SLURM Avancé': 'Advanced SLURM',
    'Bonnes pratiques et projet final': 'Best Practices and Final Project'
  };
  return translations[frTitle] || frTitle;
}

function translateWeekDescription(frDesc) {
  const translations = {
    'Découvrez les commandes de base du shell Bash et la navigation dans le système de fichiers.': 'Discover basic Bash shell commands and file system navigation.',
    'Apprenez à créer, copier, déplacer et supprimer des fichiers et répertoires.': 'Learn to create, copy, move, and delete files and directories.',
    'Maîtrisez les redirections et les pipes pour combiner des commandes.': 'Master redirections and pipes to combine commands.',
    'Créez vos premiers scripts Bash avec des variables, conditions et boucles.': 'Create your first Bash scripts with variables, conditions, and loops.',
    'Introduction au gestionnaire de workload SLURM pour les clusters HPC.': 'Introduction to SLURM workload manager for HPC clusters.',
    'Apprenez à soumettre et gérer des jobs sur un cluster SLURM.': 'Learn to submit and manage jobs on a SLURM cluster.',
    'Techniques avancées: dépendances, arrays, optimisation des ressources.': 'Advanced techniques: dependencies, arrays, resource optimization.',
    'Projet final intégrant toutes les compétences acquises.': 'Final project integrating all acquired skills.'
  };
  return translations[frDesc] || frDesc;
}

function translateWeekContent(content) {
  if (!content) return content;
  // Keep content as-is for now (contains code examples)
  return content;
}

function translateExerciseTitle(title) {
  const commonTranslations = {
    'Où suis-je?': 'Where am I?',
    'Lister les fichiers': 'List files',
    'Créer un répertoire': 'Create a directory',
    'Naviguer vers un répertoire': 'Navigate to a directory',
    'Créer un fichier vide': 'Create an empty file',
    'Afficher du texte': 'Display text',
    'Lister avec détails': 'List with details',
    'Fichiers cachés': 'Hidden files',
    'Remonter d\'un niveau': 'Go up one level',
    'Chemin absolu': 'Absolute path',
    'Créer plusieurs répertoires': 'Create multiple directories',
    'Manuel d\'utilisation': 'User manual',
    'Copier un fichier': 'Copy a file',
    'Renommer un fichier': 'Rename a file',
    'Supprimer un fichier': 'Delete a file',
    'Copier récursivement': 'Copy recursively',
    'Rechercher des fichiers': 'Search for files',
    'Afficher le contenu': 'Display content',
    'Rechercher dans un fichier': 'Search in a file',
    'Permissions de lecture': 'Read permissions',
    'Modifier les permissions': 'Modify permissions',
    'Compter les lignes': 'Count lines'
  };
  return commonTranslations[title] || title;
}

function translateExerciseDescription(desc) {
  // Basic word-by-word translations for common phrases
  if (!desc) return desc;
  let translated = desc
    .replace(/Utilisez/g, 'Use')
    .replace(/pour afficher/g, 'to display')
    .replace(/pour créer/g, 'to create')
    .replace(/pour copier/g, 'to copy')
    .replace(/pour lister/g, 'to list')
    .replace(/le répertoire courant/g, 'the current directory')
    .replace(/les fichiers/g, 'the files')
    .replace(/un répertoire/g, 'a directory')
    .replace(/un fichier/g, 'a file');

  return translated;
}

function translateInstructions(instr) {
  if (!instr) return instr;
  // Keep code examples, translate text
  let translated = instr
    .replace(/<li>Tapez/g, '<li>Type')
    .replace(/<li>Utilisez/g, '<li>Use')
    .replace(/dans le terminal/g, 'in the terminal')
    .replace(/la commande/g, 'the command')
    .replace(/Validez votre réponse/g, 'Validate your answer');

  return translated;
}

function translateHints(hints) {
  if (!hints) return hints;
  let translated = hints
    .replace(/La commande/g, 'The command')
    .replace(/permet de/g, 'allows to')
    .replace(/Tapez simplement/g, 'Simply type')
    .replace(/sans arguments/g, 'without arguments');

  return translated;
}
