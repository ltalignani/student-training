#!/usr/bin/env node

/**
 * Ajoute 18 nouveaux exercices par semaine pour atteindre 30 total
 * Structure: 6 exercices/jour × 5 jours
 *
 * Semaines concernées: 1, 2, 3
 * Total à créer: 54 nouveaux exercices
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../database/training.db');
const db = new sqlite3.Database(dbPath);

console.log('🚀 Ajout de 18 nouveaux exercices par semaine (30 total)');
console.log('================================================\n');

// SEMAINE 1: Introduction à Bash (18 nouveaux + 12 existants = 30 total)
const week1NewExercises = [
  // JOUR 1 (Ex 13-18) - 6 exercices: 5 easy, 1 medium
  {
    week: 1, num: 13,
    title: "Afficher le chemin physique",
    desc: "Utilisez pwd avec l'option -P",
    instructions: "<p>La commande <code>pwd -P</code> affiche le chemin physique réel, sans liens symboliques.</p><p>Tapez <code>pwd -P</code></p>",
    hints: "L'option -P signifie 'physical'",
    type: "regex",
    data: JSON.stringify({ pattern: "pwd\\s+-P", flags: "i" }),
    points: 10, diff: "easy"
  },
  {
    week: 1, num: 14,
    title: "Lister en une colonne",
    desc: "Affichez les fichiers en une seule colonne avec ls -1",
    instructions: "<p>L'option <code>-1</code> (chiffre un) affiche un fichier par ligne.</p><p>Utilisez <code>ls -1</code></p>",
    hints: "C'est le chiffre 1, pas la lettre l",
    type: "regex",
    data: JSON.stringify({ pattern: "ls\\s+-1", flags: "i" }),
    points: 10, diff: "easy"
  },
  {
    week: 1, num: 15,
    title: "Créer avec chemin absolu",
    desc: "Créez le répertoire ~/work",
    instructions: "<p>Créez le répertoire <code>work</code> dans votre répertoire personnel.</p><p>Utilisez <code>mkdir ~/work</code></p>",
    hints: "~ représente votre répertoire personnel",
    type: "regex",
    data: JSON.stringify({ pattern: "mkdir\\s+~/work", flags: "i" }),
    points: 10, diff: "easy"
  },
  {
    week: 1, num: 16,
    title: "Navigation chemin absolu",
    desc: "Allez dans /tmp avec un chemin absolu",
    instructions: "<p>Utilisez <code>cd /tmp</code> pour naviguer vers /tmp avec un chemin absolu.</p>",
    hints: "Un chemin absolu commence par /",
    type: "regex",
    data: JSON.stringify({ pattern: "cd\\s+/tmp", flags: "i" }),
    points: 10, diff: "easy"
  },
  {
    week: 1, num: 17,
    title: "Créer fichier Markdown",
    desc: "Créez le fichier notes.md",
    instructions: "<p>Utilisez <code>touch notes.md</code> pour créer un fichier Markdown vide.</p>",
    hints: ".md est l'extension pour Markdown",
    type: "regex",
    data: JSON.stringify({ pattern: "touch\\s+notes\\.md", flags: "i" }),
    points: 10, diff: "easy"
  },
  {
    week: 1, num: 18,
    title: "Echo avec guillemets",
    desc: "Affichez 'Bonjour Bash'",
    instructions: "<p>Utilisez <code>echo \"Bonjour Bash\"</code> pour afficher du texte avec espaces.</p>",
    hints: "Les guillemets permettent les espaces",
    type: "output",
    data: JSON.stringify({ expected_output: "Bonjour Bash" }),
    points: 15, diff: "medium"
  },

  // JOUR 2 (Ex 19-24) - 6 exercices: 4 easy, 2 medium
  {
    week: 1, num: 19,
    title: "Trier par date de modification",
    desc: "Listez les fichiers triés par date avec ls -lt",
    instructions: "<p>L'option <code>-t</code> trie par date (time).</p><p>Combinez avec <code>-l</code>: <code>ls -lt</code></p>",
    hints: "-t pour time (temps)",
    type: "regex",
    data: JSON.stringify({ pattern: "ls\\s+-[^\\s]*[lt][^\\s]*[lt]", flags: "i" }),
    points: 15, diff: "easy"
  },
  {
    week: 1, num: 20,
    title: "Trier par taille",
    desc: "Listez les fichiers triés par taille avec ls -lS",
    instructions: "<p>L'option <code>-S</code> (majuscule) trie par taille (Size).</p><p>Utilisez <code>ls -lS</code></p>",
    hints: "S majuscule pour Size",
    type: "regex",
    data: JSON.stringify({ pattern: "ls\\s+-[^\\s]*[lS][^\\s]*[lS]", flags: "" }),
    points: 15, diff: "easy"
  },
  {
    week: 1, num: 21,
    title: "Listing récursif",
    desc: "Affichez tous les fichiers récursivement avec ls -R",
    instructions: "<p>L'option <code>-R</code> (majuscule) liste récursivement tous les sous-répertoires.</p><p>Tapez <code>ls -R</code></p>",
    hints: "R majuscule pour Recursive",
    type: "regex",
    data: JSON.stringify({ pattern: "ls\\s+-[^\\s]*R", flags: "" }),
    points: 20, diff: "medium"
  },
  {
    week: 1, num: 22,
    title: "Chemin relatif avec cd",
    desc: "Naviguez avec un chemin relatif complexe",
    instructions: "<p>Utilisez <code>cd ..</code> pour remonter, puis descendez dans un autre répertoire.</p><p>Exemple: <code>cd ../tmp</code></p>",
    hints: "../ monte d'un niveau",
    type: "regex",
    data: JSON.stringify({ pattern: "cd\\s+\\.\\./", flags: "i" }),
    points: 15, diff: "easy"
  },
  {
    week: 1, num: 23,
    title: "Répertoire précédent",
    desc: "Retournez au répertoire précédent avec cd -",
    instructions: "<p>La commande <code>cd -</code> vous ramène au répertoire où vous étiez précédemment.</p>",
    hints: "Le tiret - signifie précédent",
    type: "regex",
    data: JSON.stringify({ pattern: "cd\\s+-\\s*$", flags: "i" }),
    points: 20, diff: "medium"
  },
  {
    week: 1, num: 24,
    title: "Créer plusieurs fichiers",
    desc: "Créez test1.txt, test2.txt et test3.txt en une commande",
    instructions: "<p>Utilisez <code>touch test1.txt test2.txt test3.txt</code></p><p>Les noms sont séparés par des espaces.</p>",
    hints: "touch accepte plusieurs fichiers",
    type: "regex",
    data: JSON.stringify({ pattern: "touch\\s+test1\\.txt\\s+test2\\.txt\\s+test3\\.txt", flags: "i" }),
    points: 15, diff: "easy"
  },

  // JOUR 3 (Ex 25-30) - 6 exercices: 3 easy, 3 medium
  {
    week: 1, num: 25,
    title: "Tailles lisibles",
    desc: "Affichez les tailles en format lisible avec ls -lh",
    instructions: "<p>L'option <code>-h</code> affiche les tailles en Ko, Mo, Go.</p><p>Utilisez <code>ls -lh</code></p>",
    hints: "-h pour human-readable",
    type: "regex",
    data: JSON.stringify({ pattern: "ls\\s+-[^\\s]*[lh][^\\s]*[lh]", flags: "i" }),
    points: 15, diff: "easy"
  },
  {
    week: 1, num: 26,
    title: "Variable d'environnement PWD",
    desc: "Affichez le répertoire courant avec echo $PWD",
    instructions: "<p>La variable <code>$PWD</code> contient le chemin du répertoire actuel.</p><p>Utilisez <code>echo $PWD</code></p>",
    hints: "$ permet d'accéder aux variables",
    type: "regex",
    data: JSON.stringify({ pattern: "echo\\s+\\$PWD", flags: "i" }),
    points: 20, diff: "medium"
  },
  {
    week: 1, num: 27,
    title: "Lister seulement les répertoires",
    desc: "Listez uniquement les répertoires avec ls -d */",
    instructions: "<p>La combinaison <code>ls -d */</code> liste seulement les répertoires.</p><p>Le <code>*/</code> est un pattern pour les répertoires.</p>",
    hints: "-d empêche la descente dans les répertoires",
    type: "regex",
    data: JSON.stringify({ pattern: "ls\\s+-d\\s+\\*/", flags: "i" }),
    points: 20, diff: "medium"
  },
  {
    week: 1, num: 28,
    title: "mkdir en mode verbeux",
    desc: "Créez 'logs' en mode verbeux avec mkdir -v",
    instructions: "<p>L'option <code>-v</code> (verbose) affiche ce qui est créé.</p><p>Utilisez <code>mkdir -v logs</code></p>",
    hints: "-v pour verbose (bavard)",
    type: "regex",
    data: JSON.stringify({ pattern: "mkdir\\s+-v\\s+logs", flags: "i" }),
    points: 15, diff: "easy"
  },
  {
    week: 1, num: 29,
    title: "Echo avec redirection",
    desc: "Créez fichier.txt contenant 'Hello' avec echo",
    instructions: "<p>Utilisez <code>echo \"Hello\" > fichier.txt</code></p><p>Le <code>></code> redirige vers un fichier.</p>",
    hints: "> crée ou écrase le fichier",
    type: "regex",
    data: JSON.stringify({ pattern: "echo.*>.*fichier\\.txt", flags: "i" }),
    points: 20, diff: "medium"
  },
  {
    week: 1, num: 30,
    title: "Créer structure complexe",
    desc: "Créez project/src/main en une commande",
    instructions: "<p>Utilisez <code>mkdir -p project/src/main</code></p><p>L'option <code>-p</code> crée tous les répertoires parents nécessaires.</p>",
    hints: "-p crée l'arborescence complète",
    type: "regex",
    data: JSON.stringify({ pattern: "mkdir\\s+-p\\s+project/src/main", flags: "i" }),
    points: 15, diff: "easy"
  },
];

console.log(`✅ Semaine 1: ${week1NewExercises.length} nouveaux exercices définis`);

// Fonction pour insérer les exercices
function insertExercises(exercises, callback) {
  const stmt = db.prepare(`
    INSERT INTO exercises (
      week_number, exercise_number, title,
      description, instructions,
      hints, validation_type, validation_data,
      points, difficulty
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  let count = 0;
  exercises.forEach(ex => {
    stmt.run(
      ex.week, ex.num, ex.title,
      ex.desc, ex.instructions,
      ex.hints, ex.type, ex.data,
      ex.points, ex.diff,
      (err) => {
        if (err) {
          console.error(`❌ Erreur Ex ${ex.week}-${ex.num}:`, err.message);
        } else {
          count++;
          console.log(`   ✅ Ex ${ex.week}-${ex.num}: ${ex.title}`);
        }
      }
    );
  });

  stmt.finalize(() => {
    console.log(`\n📊 ${count}/${exercises.length} exercices insérés`);
    if (callback) callback();
  });
}

// Insertion Semaine 1
console.log('\n📝 Insertion Semaine 1...');
insertExercises(week1NewExercises, () => {
  db.close();
  console.log('\n✅ Terminé!');
});
