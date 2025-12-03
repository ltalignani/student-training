const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database', 'training.db');
const db = new sqlite3.Database(dbPath);

console.log('Adding improved translations to database...\n');

// Add English columns if they don't exist
const addColumn = (table, column) => {
  return new Promise((resolve) => {
    db.run(`ALTER TABLE ${table} ADD COLUMN ${column} TEXT`, (err) => {
      if (err && !err.message.includes('duplicate column')) {
        console.error(`Error adding ${column} to ${table}:`, err.message);
      }
      resolve();
    });
  });
};

async function addColumns() {
  await addColumn('weeks', 'title_en');
  await addColumn('weeks', 'description_en');
  await addColumn('weeks', 'content_en');
  await addColumn('exercises', 'title_en');
  await addColumn('exercises', 'description_en');
  await addColumn('exercises', 'instructions_en');
  await addColumn('exercises', 'hints_en');
  console.log('✓ Columns added\n');
}

// Week content translations with proper HTML
const weekContentTranslations = {
  1: `
      <h3>Week Objectives</h3>
      <ul>
        <li>Understand how the Bash shell works</li>
        <li>Master navigation commands</li>
        <li>Learn to manipulate basic files and directories</li>
      </ul>

      <h3>Essential Commands</h3>
      <ul>
        <li><code>pwd</code> - Print working directory</li>
        <li><code>ls</code> - List files and directories</li>
        <li><code>cd</code> - Change directory</li>
        <li><code>mkdir</code> - Create a directory</li>
        <li><code>touch</code> - Create an empty file</li>
        <li><code>echo</code> - Display text</li>
        <li><code>cat</code> - Display file content</li>
      </ul>

      <h3>General Syntax</h3>
      <pre><code>command [options] [arguments]</code></pre>

      <p>Example:</p>
      <pre><code>ls -la /home</code></pre>
    `,
  2: `
      <h3>Week Objectives</h3>
      <ul>
        <li>Master file operations</li>
        <li>Understand permissions</li>
        <li>Learn to search for files</li>
      </ul>

      <h3>Essential Commands</h3>
      <ul>
        <li><code>cp</code> - Copy files</li>
        <li><code>mv</code> - Move/rename files</li>
        <li><code>rm</code> - Remove files</li>
        <li><code>find</code> - Search for files</li>
        <li><code>grep</code> - Search in files</li>
        <li><code>chmod</code> - Change permissions</li>
      </ul>
    `,
  3: `
      <h3>Week Objectives</h3>
      <ul>
        <li>Master redirections</li>
        <li>Combine commands with pipes</li>
        <li>Process data streams</li>
      </ul>

      <h3>Essential Commands</h3>
      <ul>
        <li><code>&gt;</code> - Redirect output</li>
        <li><code>&gt;&gt;</code> - Append to file</li>
        <li><code>|</code> - Pipe commands</li>
        <li><code>sort</code> - Sort lines</li>
        <li><code>uniq</code> - Remove duplicates</li>
        <li><code>wc</code> - Count lines/words</li>
      </ul>
    `,
  4: `
      <h3>Week Objectives</h3>
      <ul>
        <li>Create Bash scripts</li>
        <li>Use variables and conditions</li>
        <li>Write loops and functions</li>
      </ul>

      <h3>Key Concepts</h3>
      <ul>
        <li>Shebang: <code>#!/bin/bash</code></li>
        <li>Variables: <code>VAR=value</code></li>
        <li>Conditions: <code>if [ condition ]; then ... fi</code></li>
        <li>Loops: <code>for</code>, <code>while</code></li>
        <li>Functions: <code>function_name() { ... }</code></li>
      </ul>
    `,
  5: `
      <h3>Week Objectives</h3>
      <ul>
        <li>Understand SLURM workload manager</li>
        <li>View cluster status</li>
        <li>Submit basic jobs</li>
      </ul>

      <h3>Essential Commands</h3>
      <ul>
        <li><code>sinfo</code> - View partitions</li>
        <li><code>squeue</code> - View job queue</li>
        <li><code>sbatch</code> - Submit batch job</li>
        <li><code>scancel</code> - Cancel job</li>
        <li><code>srun</code> - Run interactive job</li>
      </ul>
    `,
  6: `
      <h3>Week Objectives</h3>
      <ul>
        <li>Configure job resources</li>
        <li>Use job arrays</li>
        <li>Manage output files</li>
      </ul>

      <h3>Key Directives</h3>
      <ul>
        <li><code>#SBATCH --time=</code> - Time limit</li>
        <li><code>#SBATCH --mem=</code> - Memory</li>
        <li><code>#SBATCH --cpus-per-task=</code> - CPUs</li>
        <li><code>#SBATCH --array=</code> - Job array</li>
      </ul>
    `,
  7: `
      <h3>Week Objectives</h3>
      <ul>
        <li>Master job dependencies</li>
        <li>Optimize resource usage</li>
        <li>Monitor job efficiency</li>
      </ul>

      <h3>Advanced Features</h3>
      <ul>
        <li>Job dependencies: <code>--dependency=</code></li>
        <li>Node constraints: <code>--constraint=</code></li>
        <li>Efficiency analysis: <code>seff</code></li>
      </ul>
    `,
  8: `
      <h3>Week Objectives</h3>
      <ul>
        <li>Apply best practices</li>
        <li>Create robust scripts</li>
        <li>Complete final project</li>
      </ul>

      <h3>Best Practices</h3>
      <ul>
        <li>Error handling: <code>set -e</code></li>
        <li>Logging and debugging</li>
        <li>Validation and cleanup</li>
        <li>Resource optimization</li>
      </ul>
    `
};

const weekTitles = {
  'Introduction à Bash': 'Introduction to Bash',
  'Manipulation de fichiers': 'File Manipulation',
  'Redirection et Pipes': 'Redirection and Pipes',
  'Scripts Bash': 'Bash Scripts',
  'Introduction à SLURM': 'Introduction to SLURM',
  'Soumission de jobs SLURM': 'SLURM Job Submission',
  'SLURM Avancé': 'Advanced SLURM',
  'Bonnes pratiques et projet final': 'Best Practices and Final Project'
};

const weekDescriptions = {
  'Découvrez les commandes de base du shell Bash et la navigation dans le système de fichiers.':
    'Discover basic Bash shell commands and file system navigation.',
  'Apprenez à créer, copier, déplacer et supprimer des fichiers et répertoires.':
    'Learn to create, copy, move, and delete files and directories.',
  'Maîtrisez les redirections et les pipes pour combiner des commandes.':
    'Master redirections and pipes to combine commands.',
  'Créez vos premiers scripts Bash avec des variables, conditions et boucles.':
    'Create your first Bash scripts with variables, conditions, and loops.',
  'Introduction au gestionnaire de workload SLURM pour les clusters HPC.':
    'Introduction to SLURM workload manager for HPC clusters.',
  'Apprenez à soumettre et gérer des jobs sur un cluster SLURM.':
    'Learn to submit and manage jobs on a SLURM cluster.',
  'Techniques avancées: dépendances, arrays, optimisation des ressources.':
    'Advanced techniques: dependencies, arrays, resource optimization.',
  'Projet final intégrant toutes les compétences acquises.':
    'Final project integrating all acquired skills.'
};

async function translateWeeks() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM weeks ORDER BY week_number', (err, weeks) => {
      if (err) {
        reject(err);
        return;
      }

      let completed = 0;
      weeks.forEach(week => {
        const titleEn = weekTitles[week.title] || week.title;
        const descEn = weekDescriptions[week.description] || week.description;
        const contentEn = weekContentTranslations[week.week_number] || week.content;

        db.run(
          'UPDATE weeks SET title_en = ?, description_en = ?, content_en = ? WHERE week_number = ?',
          [titleEn, descEn, contentEn, week.week_number],
          (err) => {
            if (err) console.error(`Error updating week ${week.week_number}:`, err);
            completed++;
            if (completed === weeks.length) {
              console.log(`✓ Translated ${weeks.length} weeks\n`);
              resolve();
            }
          }
        );
      });
    });
  });
}

// Exercise translations
const exerciseTitles = {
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
  'Compter les lignes': 'Count lines',
  'Wildcards: tous les .log': 'Wildcards: all .log files',
  'Supprimer un répertoire': 'Delete a directory',
  'Redirection simple': 'Simple redirection',
  'Ajout à un fichier': 'Append to file',
  'Premier pipe': 'First pipe',
  'Trier des données': 'Sort data',
  'Supprimer les doublons': 'Remove duplicates',
  'Head et Tail': 'Head and Tail',
  'Compter avec wc': 'Count with wc',
  'Tee: dupliquer la sortie': 'Tee: duplicate output',
  'Redirection d\'erreur': 'Error redirection',
  'Tout rediriger': 'Redirect everything',
  'Pipeline complexe': 'Complex pipeline',
  'Grep avec pipe': 'Grep with pipe',
  'Premier script': 'First script',
  'Rendre exécutable': 'Make executable',
  'Variables simples': 'Simple variables',
  'Variables spéciales': 'Special variables',
  'Condition if simple': 'Simple if condition',
  'Boucle for simple': 'Simple for loop',
  'Boucle sur fichiers': 'Loop over files',
  'Fonction bash': 'Bash function',
  'Comparaison de chaînes': 'String comparison',
  'Boucle while': 'While loop',
  'Case statement': 'Case statement',
  'Script complet': 'Complete script',
  'Afficher les partitions': 'Show partitions',
  'Voir la queue': 'View queue',
  'Voir vos jobs': 'View your jobs',
  'Script SLURM basique': 'Basic SLURM script',
  'Spécifier le temps': 'Specify time',
  'Nombre de tâches': 'Number of tasks',
  'Fichier de sortie': 'Output file',
  'Soumettre un job': 'Submit a job',
  'Annuler un job': 'Cancel a job',
  'Job interactif': 'Interactive job',
  'Historique des jobs': 'Job history',
  'Détails d\'un job': 'Job details',
  'Spécifier une partition': 'Specify partition',
  'Demander de la mémoire': 'Request memory',
  'CPUs par tâche': 'CPUs per task',
  'Plusieurs noeuds': 'Multiple nodes',
  'Notification par email': 'Email notification',
  'Job array simple': 'Simple job array',
  'Utiliser SLURM_ARRAY_TASK_ID': 'Use SLURM_ARRAY_TASK_ID',
  'Variable SLURM_JOB_ID': 'SLURM_JOB_ID variable',
  'Répertoire de soumission': 'Submission directory',
  'Limiter les jobs array concurrents': 'Limit concurrent array jobs',
  'Fichiers de sortie/erreur séparés': 'Separate output/error files',
  'Compte qualité de service': 'QOS account',
  'Dépendance afterok': 'Afterok dependency',
  'Dépendance afterany': 'Afterany dependency',
  'Contraintes de features': 'Feature constraints',
  'Exclure des noeuds': 'Exclude nodes',
  'Spécifier des noeuds': 'Specify nodes',
  'Statistiques en cours': 'Running statistics',
  'Historique détaillé': 'Detailed history',
  'Modifier un job en attente': 'Modify pending job',
  'Mettre en pause un job': 'Suspend a job',
  'Reprendre un job': 'Resume a job',
  'Job step avec srun': 'Job step with srun',
  'Efficacité du job': 'Job efficiency',
  'Script avec set -e': 'Script with set -e',
  'Variables non définies': 'Undefined variables',
  'Erreurs dans les pipes': 'Errors in pipes',
  'Logging avec tee': 'Logging with tee',
  'Vérifier les arguments': 'Check arguments',
  'Nettoyer à la sortie': 'Cleanup on exit',
  'Charger des modules': 'Load modules',
  'Timestamp dans les logs': 'Timestamp in logs',
  'Vérifier les fichiers d\'entrée': 'Check input files',
  'Variables de configuration': 'Configuration variables',
  'Pipeline de jobs': 'Job pipeline',
  'Projet final complet': 'Complete final project'
};

async function translateExercises() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM exercises ORDER BY id', (err, exercises) => {
      if (err) {
        reject(err);
        return;
      }

      let completed = 0;
      exercises.forEach(ex => {
        const titleEn = exerciseTitles[ex.title] || ex.title;
        const descEn = translateText(ex.description);
        const instrEn = translateText(ex.instructions);
        const hintsEn = translateText(ex.hints);

        db.run(
          'UPDATE exercises SET title_en = ?, description_en = ?, instructions_en = ?, hints_en = ? WHERE id = ?',
          [titleEn, descEn, instrEn, hintsEn, ex.id],
          (err) => {
            if (err) console.error(`Error updating exercise ${ex.id}:`, err);
            completed++;
            if (completed === exercises.length) {
              console.log(`✓ Translated ${exercises.length} exercises\n`);
              resolve();
            }
          }
        );
      });
    });
  });
}

function translateText(text) {
  if (!text) return text;

  return text
    .replace(/Utilisez/g, 'Use')
    .replace(/Tapez/g, 'Type')
    .replace(/Créez/g, 'Create')
    .replace(/Affichez/g, 'Display')
    .replace(/Listez/g, 'List')
    .replace(/pour afficher/g, 'to display')
    .replace(/pour créer/g, 'to create')
    .replace(/pour copier/g, 'to copy')
    .replace(/pour lister/g, 'to list')
    .replace(/pour naviguer/g, 'to navigate')
    .replace(/pour rechercher/g, 'to search')
    .replace(/le répertoire courant/g, 'the current directory')
    .replace(/les fichiers/g, 'the files')
    .replace(/un répertoire/g, 'a directory')
    .replace(/un fichier/g, 'a file')
    .replace(/dans le terminal/g, 'in the terminal')
    .replace(/la commande/g, 'the command')
    .replace(/Validez votre réponse/g, 'Validate your answer')
    .replace(/permet de/g, 'allows to')
    .replace(/Tapez simplement/g, 'Simply type')
    .replace(/sans arguments/g, 'without arguments')
    .replace(/nommé/g, 'named')
    .replace(/appelé/g, 'called')
    .replace(/avec l'option/g, 'with the option')
    .replace(/incluant/g, 'including');
}

// Fix exercise validations
async function fixValidations() {
  console.log('Fixing exercise validations...\n');

  // Exercise 1: pwd - use regex instead of command
  await updateValidation(1, 'regex', { pattern: 'pwd|/[\\w/-]+', flags: 'i' });

  // Exercise 2: ls - should use output validation to check if ls was run
  await updateValidation(2, 'regex', { pattern: 'ls', flags: 'i' });

  // Exercise 3-12 and others with file/directory operations might need file_exists validation
  // But let's keep command validation for now and test

  console.log('✓ Validations fixed\n');
}

function updateValidation(exerciseId, type, data) {
  return new Promise((resolve) => {
    db.run(
      'UPDATE exercises SET validation_type = ?, validation_data = ? WHERE id = ?',
      [type, JSON.stringify(data), exerciseId],
      (err) => {
        if (err) console.error(`Error updating validation for exercise ${exerciseId}:`, err);
        else console.log(`  - Fixed exercise ${exerciseId}`);
        resolve();
      }
    );
  });
}

// Main execution
(async () => {
  try {
    await addColumns();
    await translateWeeks();
    await translateExercises();
    await fixValidations();

    console.log('✅ All translations and fixes complete!');
    db.close();
  } catch (error) {
    console.error('Error:', error);
    db.close();
  }
})();
