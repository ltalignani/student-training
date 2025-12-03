const Database = require('../database/db');
const db = new Database();

const weeksData = [
  {
    week_number: 1,
    title: "Introduction à Bash",
    description: "Découvrez les commandes de base du shell Bash et la navigation dans le système de fichiers.",
    content: `
      <h3>Objectifs de la semaine</h3>
      <ul>
        <li>Comprendre le fonctionnement du shell Bash</li>
        <li>Maîtriser les commandes de navigation</li>
        <li>Apprendre à manipuler les fichiers et répertoires de base</li>
      </ul>

      <h3>Commandes essentielles</h3>
      <ul>
        <li><code>pwd</code> - Afficher le répertoire courant</li>
        <li><code>ls</code> - Lister les fichiers et répertoires</li>
        <li><code>cd</code> - Changer de répertoire</li>
        <li><code>mkdir</code> - Créer un répertoire</li>
        <li><code>touch</code> - Créer un fichier vide</li>
        <li><code>echo</code> - Afficher du texte</li>
        <li><code>cat</code> - Afficher le contenu d'un fichier</li>
      </ul>

      <h3>Syntaxe générale</h3>
      <pre><code>commande [options] [arguments]</code></pre>

      <p>Exemple:</p>
      <pre><code>ls -la /home</code></pre>
    `
  },
  {
    week_number: 2,
    title: "Manipulation de fichiers",
    description: "Apprenez à créer, modifier, copier, déplacer et supprimer des fichiers et répertoires.",
    content: `
      <h3>Objectifs de la semaine</h3>
      <ul>
        <li>Maîtriser les opérations sur les fichiers</li>
        <li>Comprendre les permissions Unix</li>
        <li>Utiliser les wildcards et patterns</li>
      </ul>

      <h3>Commandes de manipulation</h3>
      <ul>
        <li><code>cp</code> - Copier des fichiers/répertoires</li>
        <li><code>mv</code> - Déplacer/renommer des fichiers</li>
        <li><code>rm</code> - Supprimer des fichiers</li>
        <li><code>chmod</code> - Modifier les permissions</li>
        <li><code>chown</code> - Changer le propriétaire</li>
        <li><code>find</code> - Rechercher des fichiers</li>
        <li><code>grep</code> - Rechercher dans les fichiers</li>
      </ul>

      <h3>Wildcards</h3>
      <ul>
        <li><code>*</code> - Correspond à n'importe quelle chaîne</li>
        <li><code>?</code> - Correspond à un caractère</li>
        <li><code>[abc]</code> - Correspond à a, b ou c</li>
      </ul>
    `
  },
  {
    week_number: 3,
    title: "Redirection et Pipes",
    description: "Maîtrisez la redirection de flux et l'utilisation des pipes pour combiner des commandes.",
    content: `
      <h3>Objectifs de la semaine</h3>
      <ul>
        <li>Comprendre les flux standard (stdin, stdout, stderr)</li>
        <li>Utiliser les redirections</li>
        <li>Combiner des commandes avec les pipes</li>
      </ul>

      <h3>Redirections</h3>
      <ul>
        <li><code>></code> - Rediriger la sortie (écrase)</li>
        <li><code>>></code> - Rediriger la sortie (ajoute)</li>
        <li><code>&lt;</code> - Rediriger l'entrée</li>
        <li><code>2></code> - Rediriger les erreurs</li>
        <li><code>&amp;></code> - Rediriger tout</li>
      </ul>

      <h3>Pipes et filtres</h3>
      <ul>
        <li><code>|</code> - Pipe (passer la sortie à une autre commande)</li>
        <li><code>tee</code> - Dupliquer la sortie</li>
        <li><code>sort</code> - Trier les lignes</li>
        <li><code>uniq</code> - Supprimer les duplicats</li>
        <li><code>wc</code> - Compter lignes/mots/caractères</li>
      </ul>
    `
  },
  {
    week_number: 4,
    title: "Scripts Bash",
    description: "Apprenez à créer des scripts Bash avec des variables, conditions et boucles.",
    content: `
      <h3>Objectifs de la semaine</h3>
      <ul>
        <li>Créer des scripts Bash exécutables</li>
        <li>Utiliser des variables et des arguments</li>
        <li>Implémenter des structures de contrôle</li>
      </ul>

      <h3>Structure d'un script</h3>
      <pre><code>#!/bin/bash
# Commentaire
echo "Hello World"</code></pre>

      <h3>Variables</h3>
      <pre><code>NAME="value"
echo $NAME
echo $\{NAME}</code></pre>

      <h3>Structures de contrôle</h3>
      <ul>
        <li>Conditions: <code>if [ condition ]; then ... fi</code></li>
        <li>Boucle for: <code>for i in {1..10}; do ... done</code></li>
        <li>Boucle while: <code>while [ condition ]; do ... done</code></li>
        <li>Case: <code>case $var in pattern) ... ;; esac</code></li>
      </ul>
    `
  },
  {
    week_number: 5,
    title: "Introduction à SLURM",
    description: "Découvrez SLURM, le gestionnaire de charge pour clusters de calcul.",
    content: `
      <h3>Objectifs de la semaine</h3>
      <ul>
        <li>Comprendre l'architecture SLURM</li>
        <li>Connaître les commandes de base</li>
        <li>Soumettre des jobs simples</li>
      </ul>

      <h3>Qu'est-ce que SLURM?</h3>
      <p>SLURM (Simple Linux Utility for Resource Management) est un gestionnaire de charge open-source pour clusters Linux.</p>

      <h3>Commandes principales</h3>
      <ul>
        <li><code>sinfo</code> - Informations sur les partitions et noeuds</li>
        <li><code>squeue</code> - Liste des jobs en attente/exécution</li>
        <li><code>sbatch</code> - Soumettre un script batch</li>
        <li><code>srun</code> - Exécuter une commande interactive</li>
        <li><code>scancel</code> - Annuler un job</li>
        <li><code>sacct</code> - Historique des jobs</li>
      </ul>

      <h3>Anatomie d'un job SLURM</h3>
      <pre><code>#!/bin/bash
#SBATCH --job-name=test
#SBATCH --time=01:00:00
#SBATCH --ntasks=1

echo "Job exécuté sur $(hostname)"</code></pre>
    `
  },
  {
    week_number: 6,
    title: "Soumission de jobs SLURM",
    description: "Maîtrisez la soumission et la gestion de jobs sur un cluster SLURM.",
    content: `
      <h3>Objectifs de la semaine</h3>
      <ul>
        <li>Créer des scripts SLURM complets</li>
        <li>Gérer les ressources (CPU, mémoire, temps)</li>
        <li>Utiliser les arrays de jobs</li>
      </ul>

      <h3>Options SBATCH importantes</h3>
      <ul>
        <li><code>#SBATCH --partition=nom</code> - Partition à utiliser</li>
        <li><code>#SBATCH --nodes=N</code> - Nombre de noeuds</li>
        <li><code>#SBATCH --ntasks=N</code> - Nombre de tâches</li>
        <li><code>#SBATCH --cpus-per-task=N</code> - CPUs par tâche</li>
        <li><code>#SBATCH --mem=Ng</code> - Mémoire requise</li>
        <li><code>#SBATCH --time=HH:MM:SS</code> - Temps maximum</li>
        <li><code>#SBATCH --output=fichier</code> - Fichier de sortie</li>
        <li><code>#SBATCH --error=fichier</code> - Fichier d'erreur</li>
      </ul>

      <h3>Job Arrays</h3>
      <pre><code>#SBATCH --array=1-10
echo "Task ID: $\{SLURM_ARRAY_TASK_ID}"</code></pre>

      <h3>Variables d'environnement SLURM</h3>
      <ul>
        <li><code>$\{SLURM_JOB_ID}</code> - ID du job</li>
        <li><code>$\{SLURM_JOB_NAME}</code> - Nom du job</li>
        <li><code>$\{SLURM_SUBMIT_DIR}</code> - Répertoire de soumission</li>
        <li><code>$\{SLURM_CPUS_PER_TASK}</code> - CPUs alloués</li>
      </ul>
    `
  },
  {
    week_number: 7,
    title: "SLURM Avancé",
    description: "Techniques avancées pour optimiser vos jobs SLURM et gérer les dépendances.",
    content: `
      <h3>Objectifs de la semaine</h3>
      <ul>
        <li>Gérer les dépendances entre jobs</li>
        <li>Optimiser l'utilisation des ressources</li>
        <li>Utiliser les contraintes et réservations</li>
      </ul>

      <h3>Dépendances de jobs</h3>
      <pre><code># Job 2 démarre après succès de Job 1
sbatch --dependency=afterok:JOB_ID script.sh

# Job 2 démarre après fin de Job 1 (succès ou échec)
sbatch --dependency=afterany:JOB_ID script.sh</code></pre>

      <h3>Contraintes</h3>
      <ul>
        <li><code>#SBATCH --constraint=feature</code> - Requiert une feature</li>
        <li><code>#SBATCH --exclude=node[1-5]</code> - Exclure des noeuds</li>
        <li><code>#SBATCH --nodelist=node[6-10]</code> - Spécifier des noeuds</li>
      </ul>

      <h3>Checkpointing</h3>
      <pre><code>#SBATCH --signal=B:USR1@120
# Envoie signal 120s avant timeout</code></pre>

      <h3>Monitoring</h3>
      <ul>
        <li><code>sstat</code> - Statistiques job en cours</li>
        <li><code>sacct</code> - Historique détaillé</li>
        <li><code>scontrol show job JOB_ID</code> - Détails complets</li>
      </ul>
    `
  },
  {
    week_number: 8,
    title: "Bonnes pratiques et projet final",
    description: "Consolidez vos connaissances avec les bonnes pratiques et un projet complet.",
    content: `
      <h3>Objectifs de la semaine</h3>
      <ul>
        <li>Appliquer les bonnes pratiques</li>
        <li>Créer un workflow complet</li>
        <li>Optimiser et debugger</li>
      </ul>

      <h3>Bonnes pratiques</h3>
      <ul>
        <li>Toujours tester avec peu de ressources d'abord</li>
        <li>Utiliser des noms de jobs descriptifs</li>
        <li>Documenter vos scripts</li>
        <li>Vérifier les fichiers de sortie/erreur</li>
        <li>Nettoyer les fichiers temporaires</li>
        <li>Utiliser des modules pour les logiciels</li>
      </ul>

      <h3>Gestion des erreurs</h3>
      <pre><code>set -e  # Arrêter si erreur
set -u  # Erreur si variable non définie
set -o pipefail  # Erreur dans pipe</code></pre>

      <h3>Logging</h3>
      <pre><code>LOG_FILE="job_$\{SLURM_JOB_ID}.log"
exec > >(tee -a "$\{LOG_FILE}")
exec 2>&1</code></pre>

      <h3>Projet final</h3>
      <p>Créez un pipeline complet qui:</p>
      <ul>
        <li>Traite des données d'entrée</li>
        <li>Utilise plusieurs jobs avec dépendances</li>
        <li>Génère des rapports de résultats</li>
        <li>Gère les erreurs proprement</li>
      </ul>
    `
  }
];

// Week 1 exercises
const week1Exercises = [
  {
    week_number: 1,
    exercise_number: 1,
    title: "Où suis-je?",
    description: "Affichez votre répertoire de travail actuel",
    instructions: "<p>Utilisez la commande <code>pwd</code> pour afficher le chemin complet de votre répertoire actuel.</p>",
    hints: "La commande pwd signifie 'print working directory'",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "pwd",
      alternatives: ["pwd "]
    }),
    points: 10,
    difficulty: "easy"
  },
  {
    week_number: 1,
    exercise_number: 2,
    title: "Lister les fichiers",
    description: "Affichez la liste des fichiers du répertoire courant",
    instructions: "<p>Utilisez la commande <code>ls</code> pour lister tous les fichiers.</p>",
    hints: "La commande ls signifie 'list'",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "ls",
      alternatives: ["ls ", "ls -l", "ls -la", "ls -a"]
    }),
    points: 10,
    difficulty: "easy"
  },
  {
    week_number: 1,
    exercise_number: 3,
    title: "Créer un répertoire",
    description: "Créez un répertoire nommé 'projects'",
    instructions: "<p>Utilisez la commande <code>mkdir</code> pour créer un nouveau répertoire appelé 'projects'.</p>",
    hints: "mkdir signifie 'make directory'",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "mkdir projects",
      alternatives: ["mkdir projects "]
    }),
    points: 10,
    difficulty: "easy"
  },
  {
    week_number: 1,
    exercise_number: 4,
    title: "Naviguer vers un répertoire",
    description: "Changez de répertoire vers 'projects'",
    instructions: "<p>Utilisez la commande <code>cd</code> pour aller dans le répertoire 'projects' que vous venez de créer.</p>",
    hints: "cd signifie 'change directory'",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "cd projects",
      alternatives: ["cd projects ", "cd ./projects", "cd ./projects/"]
    }),
    points: 10,
    difficulty: "easy"
  },
  {
    week_number: 1,
    exercise_number: 5,
    title: "Créer un fichier vide",
    description: "Créez un fichier vide nommé 'README.txt'",
    instructions: "<p>Utilisez la commande <code>touch</code> pour créer un fichier vide appelé 'README.txt'.</p>",
    hints: "La commande touch crée un fichier vide s'il n'existe pas",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "touch README.txt",
      alternatives: ["touch README.txt "]
    }),
    points: 10,
    difficulty: "easy"
  },
  {
    week_number: 1,
    exercise_number: 6,
    title: "Afficher du texte",
    description: "Utilisez echo pour afficher 'Hello World'",
    instructions: "<p>Utilisez la commande <code>echo</code> pour afficher le texte 'Hello World' dans le terminal.</p>",
    hints: "N'oubliez pas les guillemets autour du texte",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "echo Hello World",
      alternatives: ["echo 'Hello World'", 'echo "Hello World"', "echo Hello World "]
    }),
    points: 10,
    difficulty: "easy"
  },
  {
    week_number: 1,
    exercise_number: 7,
    title: "Lister avec détails",
    description: "Listez les fichiers avec tous les détails",
    instructions: "<p>Utilisez <code>ls</code> avec l'option <code>-l</code> pour afficher les détails des fichiers (permissions, taille, date, etc.).</p>",
    hints: "L'option -l signifie 'long format'",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "ls -l",
      alternatives: ["ls -l ", "ls -la", "ls -al"]
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 1,
    exercise_number: 8,
    title: "Fichiers cachés",
    description: "Affichez aussi les fichiers cachés",
    instructions: "<p>Utilisez <code>ls</code> avec l'option <code>-a</code> pour afficher tous les fichiers, y compris les fichiers cachés (qui commencent par un point).</p>",
    hints: "L'option -a signifie 'all'. Vous pouvez combiner -l et -a: ls -la",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "ls -a",
      alternatives: ["ls -a ", "ls -la", "ls -al", "ls -all"]
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 1,
    exercise_number: 9,
    title: "Remonter d'un niveau",
    description: "Remontez au répertoire parent",
    instructions: "<p>Utilisez <code>cd ..</code> pour remonter au répertoire parent.</p>",
    hints: ".. représente le répertoire parent",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "cd ..",
      alternatives: ["cd .. ", "cd ../ "]
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 1,
    exercise_number: 10,
    title: "Chemin absolu",
    description: "Retournez au répertoire personnel",
    instructions: "<p>Utilisez <code>cd ~</code> ou simplement <code>cd</code> pour retourner à votre répertoire personnel.</p>",
    hints: "~ est un raccourci pour votre répertoire personnel (/home/username)",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "cd",
      alternatives: ["cd ", "cd ~", "cd ~ ", "cd $HOME"]
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 1,
    exercise_number: 11,
    title: "Créer plusieurs répertoires",
    description: "Créez plusieurs répertoires en une seule commande",
    instructions: "<p>Créez trois répertoires nommés 'data', 'scripts' et 'results' avec une seule commande <code>mkdir</code>.</p>",
    hints: "Vous pouvez passer plusieurs arguments à mkdir séparés par des espaces",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "mkdir data scripts results",
      alternatives: ["mkdir data scripts results ", "mkdir scripts data results", "mkdir results data scripts"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 1,
    exercise_number: 12,
    title: "Manuel d'utilisation",
    description: "Consultez le manuel de la commande ls",
    instructions: "<p>Utilisez la commande <code>man</code> pour afficher le manuel de la commande <code>ls</code>. Tapez <code>q</code> pour quitter le manuel.</p>",
    hints: "man signifie 'manual'. Syntaxe: man nom_commande",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "man ls",
      alternatives: ["man ls ", "ls --help", "help ls"]
    }),
    points: 20,
    difficulty: "medium"
  }
];

// Week 2 exercises
const week2Exercises = [
  {
    week_number: 2,
    exercise_number: 1,
    title: "Copier un fichier",
    description: "Copiez un fichier dans un autre répertoire",
    instructions: "<p>Le fichier 'data.txt' a été créé pour vous. Copiez-le dans le répertoire 'backup' avec la commande <code>cp</code>.</p>",
    hints: "Syntaxe: cp source destination",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "cp data.txt backup/",
      alternatives: ["cp data.txt backup", "cp ./data.txt backup/", "cp data.txt ./backup/"]
    }),
    points: 15,
    difficulty: "medium"
  },
  {
    week_number: 2,
    exercise_number: 2,
    title: "Renommer un fichier",
    description: "Renommez un fichier avec mv",
    instructions: "<p>Renommez le fichier 'oldname.txt' en 'newname.txt' avec la commande <code>mv</code>.</p>",
    hints: "mv sert aussi bien à déplacer qu'à renommer. Syntaxe: mv ancien_nom nouveau_nom",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "mv oldname.txt newname.txt",
      alternatives: ["mv oldname.txt newname.txt ", "mv ./oldname.txt newname.txt"]
    }),
    points: 15,
    difficulty: "medium"
  },
  {
    week_number: 2,
    exercise_number: 3,
    title: "Supprimer un fichier",
    description: "Supprimez un fichier temporaire",
    instructions: "<p>Supprimez le fichier 'temp.txt' avec la commande <code>rm</code>.</p><p><strong>Attention:</strong> La suppression est définitive!</p>",
    hints: "rm signifie 'remove'. Soyez prudent avec cette commande!",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "rm temp.txt",
      alternatives: ["rm temp.txt ", "rm ./temp.txt"]
    }),
    points: 15,
    difficulty: "medium"
  },
  {
    week_number: 2,
    exercise_number: 4,
    title: "Copier récursivement",
    description: "Copiez un répertoire entier",
    instructions: "<p>Copiez le répertoire 'project' et tout son contenu dans 'project_backup' avec l'option <code>-r</code>.</p>",
    hints: "L'option -r signifie 'recursive'. Syntaxe: cp -r source destination",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "cp -r project project_backup",
      alternatives: ["cp -r project project_backup ", "cp -r project/ project_backup", "cp -r ./project project_backup"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 2,
    exercise_number: 5,
    title: "Rechercher des fichiers",
    description: "Trouvez tous les fichiers .txt",
    instructions: "<p>Utilisez <code>find</code> pour trouver tous les fichiers avec l'extension .txt dans le répertoire courant.</p>",
    hints: "Syntaxe: find . -name '*.txt'",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "find . -name '*.txt'",
      alternatives: ['find . -name "*.txt"', "find . -name \\*.txt", "find . -name '*.txt' "]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 2,
    exercise_number: 6,
    title: "Afficher le contenu",
    description: "Affichez le contenu d'un fichier",
    instructions: "<p>Utilisez <code>cat</code> pour afficher le contenu du fichier 'message.txt'.</p>",
    hints: "cat signifie 'concatenate' mais sert aussi à afficher un fichier",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "cat message.txt",
      alternatives: ["cat message.txt ", "cat ./message.txt"]
    }),
    points: 10,
    difficulty: "easy"
  },
  {
    week_number: 2,
    exercise_number: 7,
    title: "Rechercher dans un fichier",
    description: "Cherchez un mot dans un fichier",
    instructions: "<p>Utilisez <code>grep</code> pour trouver les lignes contenant le mot 'error' dans le fichier 'log.txt'.</p>",
    hints: "Syntaxe: grep 'motif' fichier",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "grep error log.txt",
      alternatives: ["grep 'error' log.txt", 'grep "error" log.txt', "grep error log.txt "]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 2,
    exercise_number: 8,
    title: "Permissions de lecture",
    description: "Affichez les permissions d'un fichier",
    instructions: "<p>Utilisez <code>ls -l fichier.txt</code> pour voir les permissions détaillées.</p>",
    hints: "Le format des permissions est: rwxrwxrwx (propriétaire, groupe, autres)",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "ls -l fichier.txt",
      alternatives: ["ls -l fichier.txt ", "ls -l ./fichier.txt"]
    }),
    points: 15,
    difficulty: "medium"
  },
  {
    week_number: 2,
    exercise_number: 9,
    title: "Modifier les permissions",
    description: "Rendez un script exécutable",
    instructions: "<p>Utilisez <code>chmod +x script.sh</code> pour rendre le fichier exécutable.</p>",
    hints: "+x ajoute la permission d'exécution",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "chmod +x script.sh",
      alternatives: ["chmod +x script.sh ", "chmod +x ./script.sh", "chmod 755 script.sh"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 2,
    exercise_number: 10,
    title: "Compter les lignes",
    description: "Comptez le nombre de lignes dans un fichier",
    instructions: "<p>Utilisez <code>wc -l</code> pour compter les lignes du fichier 'data.csv'.</p>",
    hints: "wc signifie 'word count', -l pour compter les lignes",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "wc -l data.csv",
      alternatives: ["wc -l data.csv ", "wc -l ./data.csv"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 2,
    exercise_number: 11,
    title: "Wildcards: tous les .log",
    description: "Listez tous les fichiers .log",
    instructions: "<p>Utilisez <code>ls *.log</code> pour lister tous les fichiers avec l'extension .log.</p>",
    hints: "* correspond à n'importe quelle chaîne de caractères",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "ls *.log",
      alternatives: ["ls *.log ", "ls ./*.log"]
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 2,
    exercise_number: 12,
    title: "Supprimer un répertoire",
    description: "Supprimez un répertoire et son contenu",
    instructions: "<p>Utilisez <code>rm -r</code> pour supprimer le répertoire 'temp_dir' et tout son contenu.</p><p><strong>Attention:</strong> Opération irréversible!</p>",
    hints: "L'option -r (recursive) est nécessaire pour supprimer un répertoire",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "rm -r temp_dir",
      alternatives: ["rm -r temp_dir ", "rm -rf temp_dir", "rm -r ./temp_dir"]
    }),
    points: 20,
    difficulty: "medium"
  }
];

// Week 3 exercises
const week3Exercises = [
  {
    week_number: 3,
    exercise_number: 1,
    title: "Redirection simple",
    description: "Redirigez la sortie vers un fichier",
    instructions: "<p>Utilisez <code>echo 'Hello' > output.txt</code> pour créer un fichier avec du contenu.</p>",
    hints: "> écrase le fichier s'il existe, >> ajoute à la fin",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "echo Hello > output.txt",
      alternatives: ["echo 'Hello' > output.txt", 'echo "Hello" > output.txt', "echo Hello > output.txt "]
    }),
    points: 15,
    difficulty: "medium"
  },
  {
    week_number: 3,
    exercise_number: 2,
    title: "Ajout à un fichier",
    description: "Ajoutez du texte à un fichier existant",
    instructions: "<p>Utilisez <code>>></code> pour ajouter 'World' au fichier output.txt sans l'écraser.</p>",
    hints: ">> ajoute à la fin du fichier au lieu de l'écraser",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "echo World >> output.txt",
      alternatives: ["echo 'World' >> output.txt", 'echo "World" >> output.txt', "echo World >> output.txt "]
    }),
    points: 15,
    difficulty: "medium"
  },
  {
    week_number: 3,
    exercise_number: 3,
    title: "Premier pipe",
    description: "Combinez deux commandes avec un pipe",
    instructions: "<p>Utilisez <code>cat fichier.txt | grep 'pattern'</code> pour chercher un motif.</p>",
    hints: "Le pipe | passe la sortie de la première commande à l'entrée de la seconde",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "cat fichier.txt | grep pattern",
      alternatives: ["cat fichier.txt | grep 'pattern'", 'cat fichier.txt | grep "pattern"']
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 3,
    exercise_number: 4,
    title: "Trier des données",
    description: "Triez le contenu d'un fichier",
    instructions: "<p>Utilisez <code>sort</code> pour trier les lignes du fichier names.txt.</p>",
    hints: "sort trie par ordre alphabétique par défaut",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "sort names.txt",
      alternatives: ["sort names.txt ", "cat names.txt | sort"]
    }),
    points: 15,
    difficulty: "medium"
  },
  {
    week_number: 3,
    exercise_number: 5,
    title: "Supprimer les doublons",
    description: "Éliminez les lignes dupliquées",
    instructions: "<p>Utilisez <code>sort fichier.txt | uniq</code> pour supprimer les doublons.</p>",
    hints: "uniq ne fonctionne que sur des lignes consécutives, d'où le sort avant",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "sort fichier.txt | uniq",
      alternatives: ["sort fichier.txt | uniq ", "cat fichier.txt | sort | uniq"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 3,
    exercise_number: 6,
    title: "Head et Tail",
    description: "Affichez les 5 premières lignes",
    instructions: "<p>Utilisez <code>head -n 5 fichier.txt</code> pour afficher les 5 premières lignes.</p>",
    hints: "head affiche le début, tail affiche la fin",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "head -n 5 fichier.txt",
      alternatives: ["head -n 5 fichier.txt ", "head -5 fichier.txt", "head -n5 fichier.txt"]
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 3,
    exercise_number: 7,
    title: "Compter avec wc",
    description: "Comptez mots, lignes et caractères",
    instructions: "<p>Utilisez <code>wc fichier.txt</code> pour obtenir le nombre de lignes, mots et caractères.</p>",
    hints: "wc sans option affiche: lignes mots caractères",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "wc fichier.txt",
      alternatives: ["wc fichier.txt ", "wc ./fichier.txt"]
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 3,
    exercise_number: 8,
    title: "Tee: dupliquer la sortie",
    description: "Affichez et sauvegardez simultanément",
    instructions: "<p>Utilisez <code>echo 'test' | tee output.txt</code> pour afficher ET sauvegarder.</p>",
    hints: "tee permet de voir la sortie ET de la sauvegarder dans un fichier",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "echo test | tee output.txt",
      alternatives: ["echo 'test' | tee output.txt", 'echo "test" | tee output.txt']
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 3,
    exercise_number: 9,
    title: "Redirection d'erreur",
    description: "Redirigez les erreurs vers un fichier",
    instructions: "<p>Utilisez <code>commande 2> errors.txt</code> pour rediriger seulement les erreurs.</p>",
    hints: "2> redirige stderr (flux d'erreur), 1> ou > redirige stdout",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "ls fichier_inexistant 2> errors.txt",
      alternatives: ["ls nonexistent 2> errors.txt", "cat missing 2> errors.txt"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 3,
    exercise_number: 10,
    title: "Tout rediriger",
    description: "Redirigez sortie et erreurs ensemble",
    instructions: "<p>Utilisez <code>&></code> ou <code>&>></code> pour rediriger stdout et stderr ensemble.</p>",
    hints: "&> redirige à la fois stdout (1) et stderr (2)",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "ls &> all_output.txt",
      alternatives: ["ls &> all_output.txt ", "ls > all_output.txt 2>&1"]
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 3,
    exercise_number: 11,
    title: "Pipeline complexe",
    description: "Créez un pipeline à 3 commandes",
    instructions: "<p>Triez un fichier, supprimez les doublons, et comptez les lignes: <code>sort | uniq | wc -l</code></p>",
    hints: "Combinez sort, uniq et wc -l avec des pipes",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "sort fichier.txt | uniq | wc -l",
      alternatives: ["cat fichier.txt | sort | uniq | wc -l", "sort fichier.txt | uniq | wc -l "]
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 3,
    exercise_number: 12,
    title: "Grep avec pipe",
    description: "Recherchez dans la sortie d'une commande",
    instructions: "<p>Listez les processus et filtrez: <code>ps aux | grep bash</code></p>",
    hints: "Utilisez ps pour lister les processus, puis grep pour filtrer",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "ps aux | grep bash",
      alternatives: ["ps aux | grep bash ", "ps -ef | grep bash"]
    }),
    points: 20,
    difficulty: "medium"
  }
];

async function seedDatabase() {
  console.log('Initializing database...');
  await db.initialize();

  console.log('Seeding weeks...');
  for (const week of weeksData) {
    await new Promise((resolve, reject) => {
      db.db.run(
        `INSERT OR REPLACE INTO weeks (week_number, title, description, content, is_active)
         VALUES (?, ?, ?, ?, ?)`,
        [week.week_number, week.title, week.description, week.content, 1],
        (err) => {
          if (err) reject(err);
          else {
            console.log(`  ✓ Week ${week.week_number}: ${week.title}`);
            resolve();
          }
        }
      );
    });
  }

  console.log('\nSeeding exercises...');
  const allExercises = [...week1Exercises, ...week2Exercises, ...week3Exercises];

  for (const exercise of allExercises) {
    await new Promise((resolve, reject) => {
      db.db.run(
        `INSERT OR REPLACE INTO exercises
         (week_number, exercise_number, title, description, instructions, hints,
          validation_type, validation_data, points, difficulty)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          exercise.week_number,
          exercise.exercise_number,
          exercise.title,
          exercise.description,
          exercise.instructions,
          exercise.hints,
          exercise.validation_type,
          exercise.validation_data,
          exercise.points,
          exercise.difficulty
        ],
        (err) => {
          if (err) reject(err);
          else {
            console.log(`  ✓ Week ${exercise.week_number}, Ex ${exercise.exercise_number}: ${exercise.title}`);
            resolve();
          }
        }
      );
    });
  }

  console.log('\n✅ Database seeded successfully!');
  console.log(`   - ${weeksData.length} weeks`);
  console.log(`   - ${allExercises.length} exercises`);

  process.exit(0);
}

seedDatabase().catch(err => {
  console.error('Error seeding database:', err);
  process.exit(1);
});
