#!/usr/bin/env node

/**
 * Génère 50 exercices par semaine (10 par jour sur 5 jours)
 * Conserve les 12 exercices existants et en ajoute 38 nouveaux par semaine
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, '../database/training.db'));

// Structure: 10 exercices par jour sur 5 jours
// Progression: Facile → Moyen → Difficile au fil de la semaine
// Jour 1-2: Majoritairement facile (introduction)
// Jour 3: Mix facile/moyen (consolidation)
// Jour 4: Majoritairement moyen (pratique)
// Jour 5: Mix moyen/difficile (challenge)

const week1NewExercises = [
  // JOUR 1 - Introduction (10 exercices: 8 easy, 2 medium)
  // Les 4 premiers existent déjà (pwd, ls, mkdir, cd), ajoutons 6 nouveaux
  {
    number: 13,
    title: "Afficher le chemin avec pwd -P",
    title_en: "Display path with pwd -P",
    description: "Utilisez pwd avec l'option -P pour afficher le chemin physique",
    description_en: "Use pwd with -P option to display physical path",
    instructions: "<p>La commande <code>pwd -P</code> affiche le chemin physique réel, sans liens symboliques.</p><p>Tapez <code>pwd -P</code> pour voir le chemin physique.</p>",
    instructions_en: "<p>The <code>pwd -P</code> command displays the real physical path, without symbolic links.</p><p>Type <code>pwd -P</code> to see the physical path.</p>",
    hints: "L'option -P signifie 'physical path'",
    hints_en: "-P option means 'physical path'",
    validation_type: "regex",
    validation_data: JSON.stringify({ pattern: "pwd\\s+-P", flags: "i" }),
    points: 10,
    difficulty: "easy"
  },
  {
    number: 14,
    title: "Lister avec ls -1",
    title_en: "List with ls -1",
    description: "Affichez les fichiers en une seule colonne",
    description_en: "Display files in a single column",
    instructions: "<p>L'option <code>-1</code> (chiffre un) affiche un fichier par ligne.</p><p>Tapez <code>ls -1</code></p>",
    instructions_en: "<p>The <code>-1</code> option (number one) displays one file per line.</p><p>Type <code>ls -1</code></p>",
    hints: "C'est le chiffre 1, pas la lettre l",
    hints_en: "It's the number 1, not the letter l",
    validation_type: "regex",
    validation_data: JSON.stringify({ pattern: "ls\\s+-1", flags: "i" }),
    points: 10,
    difficulty: "easy"
  },
  {
    number: 15,
    title: "Créer un répertoire avec chemin",
    title_en: "Create directory with path",
    description: "Créez un répertoire 'work' dans votre répertoire personnel",
    description_en: "Create a 'work' directory in your home directory",
    instructions: "<p>Créez le répertoire <code>~/work</code></p><p>Utilisez: <code>mkdir ~/work</code></p>",
    instructions_en: "<p>Create the directory <code>~/work</code></p><p>Use: <code>mkdir ~/work</code></p>",
    hints: "~ représente votre répertoire personnel",
    hints_en: "~ represents your home directory",
    validation_type: "regex",
    validation_data: JSON.stringify({ pattern: "mkdir\\s+~/work", flags: "i" }),
    points: 10,
    difficulty: "easy"
  },
  {
    number: 16,
    title: "Navigation avec chemin absolu",
    title_en: "Navigate with absolute path",
    description: "Allez dans /tmp avec un chemin absolu",
    description_en: "Go to /tmp with absolute path",
    instructions: "<p>Utilisez <code>cd /tmp</code> pour naviguer avec un chemin absolu</p>",
    instructions_en: "<p>Use <code>cd /tmp</code> to navigate with absolute path</p>",
    hints: "Un chemin absolu commence par /",
    hints_en: "An absolute path starts with /",
    validation_type: "regex",
    validation_data: JSON.stringify({ pattern: "cd\\s+/tmp", flags: "i" }),
    points: 10,
    difficulty: "easy"
  },
  {
    number: 17,
    title: "Touch avec timestamp",
    title_en: "Touch with timestamp",
    description: "Créez le fichier 'notes.md'",
    description_en: "Create file 'notes.md'",
    instructions: "<p>Utilisez <code>touch notes.md</code> pour créer un fichier Markdown</p>",
    instructions_en: "<p>Use <code>touch notes.md</code> to create a Markdown file</p>",
    hints: ".md est l'extension pour Markdown",
    hints_en: ".md is the extension for Markdown",
    validation_type: "regex",
    validation_data: JSON.stringify({ pattern: "touch\\s+notes\\.md", flags: "i" }),
    points: 10,
    difficulty: "easy"
  },
  {
    number: 18,
    title: "Echo avec guillemets",
    title_en: "Echo with quotes",
    description: "Affichez 'Bonjour le monde'",
    description_en: "Display 'Hello world'",
    instructions: "<p>Utilisez <code>echo \"Bonjour le monde\"</code></p>",
    instructions_en: "<p>Use <code>echo \"Hello world\"</code></p>",
    hints: "Les guillemets permettent d'afficher plusieurs mots",
    hints_en: "Quotes allow displaying multiple words",
    validation_type: "output",
    validation_data: JSON.stringify({ expected_output: "Bonjour le monde" }),
    points: 10,
    difficulty: "easy"
  },

  // JOUR 2 - Pratique de base (10 exercices: 6 easy, 4 medium)
  // Les 2 premiers existent (ls -l, ls -a), ajoutons 8 nouveaux
  {
    number: 19,
    title: "ls avec tri par date",
    title_en: "ls sorted by date",
    description: "Listez les fichiers triés par date de modification",
    description_en: "List files sorted by modification date",
    instructions: "<p>L'option <code>-t</code> trie par date (time)</p><p>Utilisez: <code>ls -lt</code></p>",
    instructions_en: "<p>The <code>-t</code> option sorts by date (time)</p><p>Use: <code>ls -lt</code></p>",
    hints: "Combinez -l et -t",
    hints_en: "Combine -l and -t",
    validation_type: "regex",
    validation_data: JSON.stringify({ pattern: "ls\\s+-[^\\s]*[lt][^\\s]*[lt]", flags: "i" }),
    points: 15,
    difficulty: "easy"
  },
  {
    number: 20,
    title: "ls avec tri par taille",
    title_en: "ls sorted by size",
    description: "Listez les fichiers triés par taille",
    description_en: "List files sorted by size",
    instructions: "<p>L'option <code>-S</code> (majuscule) trie par taille (Size)</p><p>Utilisez: <code>ls -lS</code></p>",
    instructions_en: "<p>The <code>-S</code> option (uppercase) sorts by size</p><p>Use: <code>ls -lS</code></p>",
    hints: "S majuscule pour Size",
    hints_en: "Uppercase S for Size",
    validation_type: "regex",
    validation_data: JSON.stringify({ pattern: "ls\\s+-[^\\s]*[lS][^\\s]*[lS]", flags: "" }),
    points: 15,
    difficulty: "easy"
  },
  {
    number: 21,
    title: "ls récursif",
    title_en: "ls recursive",
    description: "Listez tous les fichiers récursivement",
    description_en: "List all files recursively",
    instructions: "<p>L'option <code>-R</code> (majuscule) affiche récursivement</p><p>Utilisez: <code>ls -R</code></p>",
    instructions_en: "<p>The <code>-R</code> option (uppercase) displays recursively</p><p>Use: <code>ls -R</code></p>",
    hints: "R majuscule pour Recursive",
    hints_en: "Uppercase R for Recursive",
    validation_type: "regex",
    validation_data: JSON.stringify({ pattern: "ls\\s+-[^\\s]*R", flags: "" }),
    points: 15,
    difficulty: "medium"
  },
  {
    number: 22,
    title: "cd avec chemin relatif",
    title_en: "cd with relative path",
    description: "Naviguez vers le parent puis dans 'tmp'",
    description_en: "Navigate to parent then to 'tmp'",
    instructions: "<p>Utilisez <code>cd ../tmp</code> pour un chemin relatif</p>",
    instructions_en: "<p>Use <code>cd ../tmp</code> for relative path</p>",
    hints: "../ signifie le répertoire parent",
    hints_en: "../ means parent directory",
    validation_type: "regex",
    validation_data: JSON.stringify({ pattern: "cd\\s+\\.\\./", flags: "i" }),
    points: 15,
    difficulty: "easy"
  },
  {
    number: 23,
    title: "cd vers le répertoire précédent",
    title_en: "cd to previous directory",
    description: "Retournez au répertoire précédent",
    description_en: "Return to previous directory",
    instructions: "<p>Utilisez <code>cd -</code> pour retourner au répertoire précédent</p>",
    instructions_en: "<p>Use <code>cd -</code> to return to previous directory</p>",
    hints: "Le tiret - signifie 'précédent'",
    hints_en: "The dash - means 'previous'",
    validation_type: "regex",
    validation_data: JSON.stringify({ pattern: "cd\\s+-", flags: "i" }),
    points: 15,
    difficulty: "medium"
  },
  {
    number: 24,
    title: "mkdir avec mode",
    title_en: "mkdir with mode",
    description: "Créez 'secure' avec permissions 700",
    description_en: "Create 'secure' with permissions 700",
    instructions: "<p>Utilisez <code>mkdir -m 700 secure</code></p><p>700 = rwx------ (lecture/écriture/exécution pour le propriétaire uniquement)</p>",
    instructions_en: "<p>Use <code>mkdir -m 700 secure</code></p><p>700 = rwx------ (read/write/execute for owner only)</p>",
    hints: "-m pour mode (permissions)",
    hints_en: "-m for mode (permissions)",
    validation_type: "regex",
    validation_data: JSON.stringify({ pattern: "mkdir\\s+-m\\s+700\\s+secure", flags: "i" }),
    points: 20,
    difficulty: "medium"
  },
  {
    number: 25,
    title: "touch multiples fichiers",
    title_en: "touch multiple files",
    description: "Créez file1.txt, file2.txt et file3.txt en une commande",
    description_en: "Create file1.txt, file2.txt and file3.txt in one command",
    instructions: "<p>Utilisez <code>touch file1.txt file2.txt file3.txt</code></p>",
    instructions_en: "<p>Use <code>touch file1.txt file2.txt file3.txt</code></p>",
    hints: "Séparez les noms par des espaces",
    hints_en: "Separate names with spaces",
    validation_type: "regex",
    validation_data: JSON.stringify({ pattern: "touch\\s+file1\\.txt\\s+file2\\.txt\\s+file3\\.txt", flags: "i" }),
    points: 15,
    difficulty: "easy"
  },
  {
    number: 26,
    title: "echo avec redirection append",
    title_en: "echo with append redirection",
    description: "Ajoutez 'Ligne 2' au fichier log.txt",
    description_en: "Append 'Line 2' to log.txt file",
    instructions: "<p>Utilisez <code>echo \"Ligne 2\" >> log.txt</code></p>",
    instructions_en: "<p>Use <code>echo \"Line 2\" >> log.txt</code></p>",
    hints: ">> ajoute sans écraser",
    hints_en: ">> appends without overwriting",
    validation_type: "regex",
    validation_data: JSON.stringify({ pattern: "echo.*>>.*log\\.txt", flags: "i" }),
    points: 20,
    difficulty: "medium"
  },

  // Continue avec les autres jours...
  // JOUR 3, 4, 5 à définir avec progression de difficulté

];

console.log("📊 Plan: 50 exercices par semaine");
console.log("   Jour 1: 10 exercices (8 easy, 2 medium) - Introduction");
console.log("   Jour 2: 10 exercices (6 easy, 4 medium) - Pratique");
console.log("   Jour 3: 10 exercices (4 easy, 6 medium) - Consolidation");
console.log("   Jour 4: 10 exercices (2 easy, 6 medium, 2 hard) - Avancé");
console.log("   Jour 5: 10 exercices (0 easy, 5 medium, 5 hard) - Challenge");
console.log("");
console.log(`✅ ${week1NewExercises.length} nouveaux exercices définis pour la semaine 1`);
console.log("");
console.log("⚠️  Ce script est un template. Implémentation complète à suivre.");

db.close();
