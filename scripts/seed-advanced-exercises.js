const Database = require('../database/db');
const db = new Database();

// Week 4 exercises - Bash Scripting
const week4Exercises = [
  {
    week_number: 4,
    exercise_number: 1,
    title: "Premier script",
    description: "Créez votre premier script bash",
    instructions: "<p>Créez un fichier <code>hello.sh</code> avec le shebang <code>#!/bin/bash</code> et une commande echo.</p>",
    hints: "Le shebang doit être la première ligne du script",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "echo '#!/bin/bash' > hello.sh",
      alternatives: ['echo "#!/bin/bash" > hello.sh', "cat > hello.sh"]
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 4,
    exercise_number: 2,
    title: "Rendre exécutable",
    description: "Rendez un script exécutable",
    instructions: "<p>Utilisez <code>chmod +x script.sh</code> pour rendre votre script exécutable.</p>",
    hints: "chmod change les permissions, +x ajoute la permission d'exécution",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "chmod +x script.sh",
      alternatives: ["chmod +x script.sh ", "chmod 755 script.sh", "chmod u+x script.sh"]
    }),
    points: 10,
    difficulty: "easy"
  },
  {
    week_number: 4,
    exercise_number: 3,
    title: "Variables simples",
    description: "Créez et utilisez une variable",
    instructions: "<p>Créez une variable NAME='Student' et affichez-la avec echo $NAME.</p>",
    hints: "Pas d'espaces autour du = lors de l'affectation",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "NAME=Student",
      alternatives: ["NAME='Student'", 'NAME="Student"', "export NAME=Student"]
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 4,
    exercise_number: 4,
    title: "Variables spéciales",
    description: "Affichez le nombre d'arguments",
    instructions: "<p>Dans un script, utilisez <code>$#</code> pour afficher le nombre d'arguments passés au script.</p>",
    hints: "$# contient le nombre d'arguments, $@ contient tous les arguments",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "$#"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 4,
    exercise_number: 5,
    title: "Condition if simple",
    description: "Testez si un fichier existe",
    instructions: "<p>Créez un if qui teste si un fichier existe: <code>if [ -f fichier ]; then echo 'existe'; fi</code></p>",
    hints: "-f teste l'existence d'un fichier, -d pour un répertoire",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "if [ -f test.txt ]; then echo existe; fi",
      alternatives: ["if [ -f test.txt ]; then echo 'existe'; fi", 'if [ -f test.txt ]; then echo "existe"; fi']
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 4,
    exercise_number: 6,
    title: "Boucle for simple",
    description: "Itérez sur une séquence",
    instructions: "<p>Créez une boucle for qui affiche les nombres de 1 à 5: <code>for i in {1..5}; do echo $i; done</code></p>",
    hints: "{1..5} génère une séquence de 1 à 5",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "for i in {1..5}; do echo $i; done",
      alternatives: ["for i in 1 2 3 4 5; do echo $i; done", "for i in $(seq 1 5); do echo $i; done"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 4,
    exercise_number: 7,
    title: "Boucle sur fichiers",
    description: "Itérez sur tous les fichiers .txt",
    instructions: "<p>Créez une boucle qui parcourt tous les fichiers .txt: <code>for file in *.txt; do echo $file; done</code></p>",
    hints: "*.txt est expansé par le shell avant la boucle",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "for file in *.txt; do echo $file; done",
      alternatives: ["for file in *.txt; do echo \"$file\"; done", "for file in *.txt; do ls $file; done"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 4,
    exercise_number: 8,
    title: "Fonction bash",
    description: "Créez une fonction simple",
    instructions: "<p>Créez une fonction qui affiche un message: <code>function hello() { echo 'Hello!'; }</code></p>",
    hints: "Appelez la fonction en tapant simplement son nom",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "function hello() { echo Hello; }",
      alternatives: ["hello() { echo 'Hello'; }", 'hello() { echo "Hello"; }', "function hello { echo Hello; }"]
    }),
    points: 25,
    difficulty: "medium"
  },
  {
    week_number: 4,
    exercise_number: 9,
    title: "Comparaison de chaînes",
    description: "Comparez deux chaînes",
    instructions: "<p>Testez si deux variables sont égales: <code>if [ \"$a\" = \"$b\" ]; then ... fi</code></p>",
    hints: "Utilisez = pour comparer des chaînes, -eq pour des nombres",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "if [ \"$a\" = \"$b\" ]; then echo equal; fi",
      alternatives: ["if [ $a = $b ]; then echo equal; fi", "if [[ $a == $b ]]; then echo equal; fi"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 4,
    exercise_number: 10,
    title: "Boucle while",
    description: "Créez une boucle while",
    instructions: "<p>Créez une boucle while avec un compteur: <code>count=0; while [ $count -lt 5 ]; do echo $count; count=$((count+1)); done</code></p>",
    hints: "-lt signifie 'less than', $((expr)) fait une opération arithmétique",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "count=0; while [ $count -lt 5 ]; do echo $count; count=$((count+1)); done",
      alternatives: ["i=0; while [ $i -lt 5 ]; do echo $i; i=$((i+1)); done"]
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 4,
    exercise_number: 11,
    title: "Case statement",
    description: "Utilisez case pour tester plusieurs valeurs",
    instructions: "<p>Créez un case qui teste une variable: <code>case $var in pattern1) echo 1;; pattern2) echo 2;; esac</code></p>",
    hints: "case est utile pour tester plusieurs valeurs possibles",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "case $1 in start) echo starting;; stop) echo stopping;; esac",
      alternatives: ["case $var in a) echo A;; b) echo B;; esac"]
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 4,
    exercise_number: 12,
    title: "Script complet",
    description: "Créez un script avec arguments et conditions",
    instructions: "<p>Créez un script qui prend un argument et affiche un message différent selon sa valeur.</p>",
    hints: "Combinez $1, if et echo dans un script",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "script"
    }),
    points: 30,
    difficulty: "hard"
  }
];

// Week 5 exercises - Introduction to SLURM
const week5Exercises = [
  {
    week_number: 5,
    exercise_number: 1,
    title: "Afficher les partitions",
    description: "Listez les partitions SLURM disponibles",
    instructions: "<p>Utilisez <code>sinfo</code> pour afficher les informations sur les partitions du cluster.</p>",
    hints: "sinfo affiche l'état des partitions et des noeuds",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "sinfo",
      alternatives: ["sinfo ", "sinfo -a"]
    }),
    points: 10,
    difficulty: "easy"
  },
  {
    week_number: 5,
    exercise_number: 2,
    title: "Voir la queue",
    description: "Affichez la liste des jobs en attente",
    instructions: "<p>Utilisez <code>squeue</code> pour voir tous les jobs dans la queue.</p>",
    hints: "squeue montre les jobs en attente et en cours d'exécution",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "squeue",
      alternatives: ["squeue ", "squeue -a", "squeue -u $USER"]
    }),
    points: 10,
    difficulty: "easy"
  },
  {
    week_number: 5,
    exercise_number: 3,
    title: "Voir vos jobs",
    description: "Affichez seulement vos jobs",
    instructions: "<p>Utilisez <code>squeue -u $USER</code> pour voir seulement vos jobs.</p>",
    hints: "$USER est une variable d'environnement contenant votre nom d'utilisateur",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "squeue -u $USER",
      alternatives: ["squeue -u $USER ", "squeue --user=$USER"]
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 5,
    exercise_number: 4,
    title: "Script SLURM basique",
    description: "Créez un script SLURM minimal",
    instructions: "<p>Créez un fichier job.sh avec le shebang et une directive SBATCH pour le nom du job.</p>",
    hints: "#!/bin/bash puis #SBATCH --job-name=mon_job",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --job-name"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 5,
    exercise_number: 5,
    title: "Spécifier le temps",
    description: "Ajoutez une limite de temps au job",
    instructions: "<p>Ajoutez la directive <code>#SBATCH --time=00:10:00</code> pour 10 minutes.</p>",
    hints: "Format: HH:MM:SS",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --time"
    }),
    points: 15,
    difficulty: "medium"
  },
  {
    week_number: 5,
    exercise_number: 6,
    title: "Nombre de tâches",
    description: "Spécifiez le nombre de tâches",
    instructions: "<p>Ajoutez <code>#SBATCH --ntasks=1</code> pour une seule tâche.</p>",
    hints: "ntasks spécifie le nombre de processus MPI",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --ntasks"
    }),
    points: 15,
    difficulty: "medium"
  },
  {
    week_number: 5,
    exercise_number: 7,
    title: "Fichier de sortie",
    description: "Redirigez la sortie vers un fichier",
    instructions: "<p>Utilisez <code>#SBATCH --output=job_%j.out</code> où %j sera remplacé par le job ID.</p>",
    hints: "%j est remplacé par le numéro du job",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --output"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 5,
    exercise_number: 8,
    title: "Soumettre un job",
    description: "Soumettez votre premier job",
    instructions: "<p>Utilisez <code>sbatch job.sh</code> pour soumettre votre script.</p>",
    hints: "sbatch retourne le numéro du job soumis",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "sbatch job.sh",
      alternatives: ["sbatch job.sh ", "sbatch ./job.sh"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 5,
    exercise_number: 9,
    title: "Annuler un job",
    description: "Annulez un job en attente",
    instructions: "<p>Utilisez <code>scancel JOB_ID</code> pour annuler un job (remplacez JOB_ID par un numéro).</p>",
    hints: "Vous pouvez annuler vos propres jobs uniquement",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "scancel 12345",
      alternatives: ["scancel 1", "scancel $SLURM_JOB_ID"]
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 5,
    exercise_number: 10,
    title: "Job interactif",
    description: "Lancez un job interactif",
    instructions: "<p>Utilisez <code>srun --pty bash</code> pour obtenir un shell interactif sur un noeud de calcul.</p>",
    hints: "--pty est nécessaire pour avoir un terminal interactif",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "srun --pty bash",
      alternatives: ["srun --pty bash ", "srun --pty /bin/bash"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 5,
    exercise_number: 11,
    title: "Historique des jobs",
    description: "Consultez l'historique de vos jobs",
    instructions: "<p>Utilisez <code>sacct</code> pour voir l'historique de vos jobs terminés.</p>",
    hints: "sacct peut être filtré par utilisateur, dates, etc.",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "sacct",
      alternatives: ["sacct ", "sacct -u $USER"]
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 5,
    exercise_number: 12,
    title: "Détails d'un job",
    description: "Affichez les détails d'un job",
    instructions: "<p>Utilisez <code>scontrol show job JOB_ID</code> pour voir tous les détails d'un job.</p>",
    hints: "scontrol donne des informations très détaillées",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "scontrol show job 12345",
      alternatives: ["scontrol show job 1", "scontrol show job $SLURM_JOB_ID"]
    }),
    points: 20,
    difficulty: "medium"
  }
];

// Week 6 exercises - SLURM Job Submission
const week6Exercises = [
  {
    week_number: 6,
    exercise_number: 1,
    title: "Spécifier une partition",
    description: "Soumettez un job à une partition spécifique",
    instructions: "<p>Ajoutez <code>#SBATCH --partition=compute</code> dans votre script.</p>",
    hints: "Utilisez sinfo pour voir les partitions disponibles",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --partition"
    }),
    points: 15,
    difficulty: "medium"
  },
  {
    week_number: 6,
    exercise_number: 2,
    title: "Demander de la mémoire",
    description: "Spécifiez la mémoire requise",
    instructions: "<p>Ajoutez <code>#SBATCH --mem=4G</code> pour demander 4 GB de mémoire.</p>",
    hints: "Utilisez M pour MB, G pour GB",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --mem"
    }),
    points: 15,
    difficulty: "medium"
  },
  {
    week_number: 6,
    exercise_number: 3,
    title: "CPUs par tâche",
    description: "Demandez plusieurs CPUs",
    instructions: "<p>Utilisez <code>#SBATCH --cpus-per-task=4</code> pour 4 CPUs.</p>",
    hints: "Utile pour les programmes multi-threadés",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --cpus-per-task"
    }),
    points: 15,
    difficulty: "medium"
  },
  {
    week_number: 6,
    exercise_number: 4,
    title: "Plusieurs noeuds",
    description: "Demandez plusieurs noeuds",
    instructions: "<p>Utilisez <code>#SBATCH --nodes=2</code> pour 2 noeuds.</p>",
    hints: "Utile pour les calculs MPI distribués",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --nodes"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 6,
    exercise_number: 5,
    title: "Notification par email",
    description: "Recevez des notifications",
    instructions: "<p>Ajoutez <code>#SBATCH --mail-type=END</code> et <code>#SBATCH --mail-user=email@example.com</code>.</p>",
    hints: "Types: BEGIN, END, FAIL, ALL",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --mail-type"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 6,
    exercise_number: 6,
    title: "Job array simple",
    description: "Créez un job array",
    instructions: "<p>Utilisez <code>#SBATCH --array=1-10</code> pour lancer 10 instances.</p>",
    hints: "$SLURM_ARRAY_TASK_ID contient l'index de chaque instance",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --array"
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 6,
    exercise_number: 7,
    title: "Utiliser SLURM_ARRAY_TASK_ID",
    description: "Affichez l'ID de tâche dans un array",
    instructions: "<p>Dans votre script array, utilisez <code>echo $SLURM_ARRAY_TASK_ID</code>.</p>",
    hints: "Chaque instance du array aura un ID différent",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "$SLURM_ARRAY_TASK_ID"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 6,
    exercise_number: 8,
    title: "Variable SLURM_JOB_ID",
    description: "Utilisez l'ID du job dans un nom de fichier",
    instructions: "<p>Créez un fichier nommé avec le job ID: <code>output_$\{SLURM_JOB_ID}.txt</code></p>",
    hints: "Utile pour éviter d'écraser des fichiers entre jobs",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "$SLURM_JOB_ID"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 6,
    exercise_number: 9,
    title: "Répertoire de soumission",
    description: "Retournez au répertoire de soumission",
    instructions: "<p>Utilisez <code>cd $SLURM_SUBMIT_DIR</code> dans votre script.</p>",
    hints: "Par défaut, le job démarre dans votre home directory",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "$SLURM_SUBMIT_DIR"
    }),
    points: 15,
    difficulty: "medium"
  },
  {
    week_number: 6,
    exercise_number: 10,
    title: "Limiter les jobs array concurrents",
    description: "Limitez le nombre de tâches simultanées",
    instructions: "<p>Utilisez <code>#SBATCH --array=1-100%10</code> pour limiter à 10 tâches simultanées.</p>",
    hints: "Le % limite le nombre de tâches qui tournent en même temps",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "--array=1-100%10"
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 6,
    exercise_number: 11,
    title: "Fichiers de sortie/erreur séparés",
    description: "Séparez stdout et stderr",
    instructions: "<p>Utilisez <code>#SBATCH --output=out_%j.txt</code> et <code>#SBATCH --error=err_%j.txt</code>.</p>",
    hints: "%j est remplacé par le job ID, %a par l'array task ID",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --error"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 6,
    exercise_number: 12,
    title: "Compte qualité de service",
    description: "Spécifiez un compte et QoS",
    instructions: "<p>Ajoutez <code>#SBATCH --account=mon_compte</code> et <code>#SBATCH --qos=normal</code>.</p>",
    hints: "Demandez à votre admin les comptes et QoS disponibles",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --account"
    }),
    points: 20,
    difficulty: "medium"
  }
];

// Week 7 exercises - Advanced SLURM
const week7Exercises = [
  {
    week_number: 7,
    exercise_number: 1,
    title: "Dépendance afterok",
    description: "Job qui démarre après succès d'un autre",
    instructions: "<p>Soumettez un job avec <code>sbatch --dependency=afterok:JOB_ID script.sh</code>.</p>",
    hints: "afterok = démarre seulement si le job parent réussit",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "sbatch --dependency=afterok:12345 script.sh",
      alternatives: ["sbatch --dependency=afterok:1 job.sh"]
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 7,
    exercise_number: 2,
    title: "Dépendance afterany",
    description: "Job qui démarre après fin (succès ou échec)",
    instructions: "<p>Utilisez <code>--dependency=afterany:JOB_ID</code>.</p>",
    hints: "afterany démarre que le job parent ait réussi ou échoué",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "sbatch --dependency=afterany:12345 script.sh",
      alternatives: ["sbatch --dependency=afterany:1 job.sh"]
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 7,
    exercise_number: 3,
    title: "Contraintes de features",
    description: "Demandez des noeuds avec des features spécifiques",
    instructions: "<p>Utilisez <code>#SBATCH --constraint='feature1&feature2'</code>.</p>",
    hints: "& pour AND, | pour OR dans les contraintes",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --constraint"
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 7,
    exercise_number: 4,
    title: "Exclure des noeuds",
    description: "Excluez certains noeuds",
    instructions: "<p>Utilisez <code>#SBATCH --exclude=node[01-05]</code>.</p>",
    hints: "Utile si certains noeuds sont plus lents ou problématiques",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --exclude"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 7,
    exercise_number: 5,
    title: "Spécifier des noeuds",
    description: "Demandez des noeuds spécifiques",
    instructions: "<p>Utilisez <code>#SBATCH --nodelist=node[10-12]</code>.</p>",
    hints: "À utiliser avec précaution, peut augmenter le temps d'attente",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "#SBATCH --nodelist"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 7,
    exercise_number: 6,
    title: "Statistiques en cours",
    description: "Consultez les stats d'un job en cours",
    instructions: "<p>Utilisez <code>sstat -j JOB_ID</code> pour voir les statistiques.</p>",
    hints: "sstat ne fonctionne que pour les jobs en cours d'exécution",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "sstat -j 12345",
      alternatives: ["sstat -j 1", "sstat --jobs=12345"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 7,
    exercise_number: 7,
    title: "Historique détaillé",
    description: "Consultez l'historique détaillé avec sacct",
    instructions: "<p>Utilisez <code>sacct -j JOB_ID --format=JobID,JobName,State,ExitCode,Elapsed</code>.</p>",
    hints: "Le format permet de personnaliser les colonnes affichées",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "sacct -j 12345 --format=JobID,State",
      alternatives: ["sacct -j 1", "sacct --jobs=12345"]
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 7,
    exercise_number: 8,
    title: "Modifier un job en attente",
    description: "Modifiez un job avant son exécution",
    instructions: "<p>Utilisez <code>scontrol update JobId=JOB_ID TimeLimit=02:00:00</code>.</p>",
    hints: "Vous ne pouvez modifier que vos propres jobs en attente",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "scontrol update JobId=12345 TimeLimit=02:00:00",
      alternatives: ["scontrol update JobId=1 TimeLimit=1:00:00"]
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 7,
    exercise_number: 9,
    title: "Mettre en pause un job",
    description: "Suspendez temporairement un job",
    instructions: "<p>Utilisez <code>scontrol suspend JOB_ID</code>.</p>",
    hints: "Utilisez scontrol resume pour relancer le job",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "scontrol suspend 12345",
      alternatives: ["scontrol suspend 1"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 7,
    exercise_number: 10,
    title: "Reprendre un job",
    description: "Relancez un job suspendu",
    instructions: "<p>Utilisez <code>scontrol resume JOB_ID</code>.</p>",
    hints: "Le job continue là où il s'était arrêté",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "scontrol resume 12345",
      alternatives: ["scontrol resume 1"]
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 7,
    exercise_number: 11,
    title: "Job step avec srun",
    description: "Lancez une étape de job avec srun",
    instructions: "<p>Dans un script SLURM, utilisez <code>srun mon_programme</code> au lieu d'appeler directement le programme.</p>",
    hints: "srun permet un meilleur tracking des ressources",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "srun"
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 7,
    exercise_number: 12,
    title: "Efficacité du job",
    description: "Consultez l'efficacité d'un job terminé",
    instructions: "<p>Utilisez <code>seff JOB_ID</code> pour voir l'efficacité CPU et mémoire.</p>",
    hints: "seff analyse l'utilisation réelle vs demandée",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "seff 12345",
      alternatives: ["seff 1"]
    }),
    points: 25,
    difficulty: "hard"
  }
];

// Week 8 exercises - Best Practices & Final Project
const week8Exercises = [
  {
    week_number: 8,
    exercise_number: 1,
    title: "Script avec set -e",
    description: "Arrêtez le script en cas d'erreur",
    instructions: "<p>Ajoutez <code>set -e</code> au début de votre script pour qu'il s'arrête à la première erreur.</p>",
    hints: "set -e fait échouer le script dès qu'une commande retourne une erreur",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "set -e"
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 8,
    exercise_number: 2,
    title: "Variables non définies",
    description: "Détectez les variables non définies",
    instructions: "<p>Ajoutez <code>set -u</code> pour générer une erreur si une variable non définie est utilisée.</p>",
    hints: "set -u évite les bugs dus à des typos dans les noms de variables",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "set -u"
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 8,
    exercise_number: 3,
    title: "Erreurs dans les pipes",
    description: "Capturez les erreurs dans les pipelines",
    instructions: "<p>Ajoutez <code>set -o pipefail</code> pour détecter les erreurs dans les pipes.</p>",
    hints: "Par défaut, seul le code de sortie de la dernière commande du pipe est vérifié",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "set -o pipefail"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 8,
    exercise_number: 4,
    title: "Logging avec tee",
    description: "Créez un système de logging",
    instructions: "<p>Redirigez stdout et stderr vers un fichier log tout en les affichant: <code>exec > >(tee log.txt); exec 2>&1</code></p>",
    hints: "Utile pour garder une trace de ce qui s'est passé",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "tee"
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 8,
    exercise_number: 5,
    title: "Vérifier les arguments",
    description: "Validez le nombre d'arguments",
    instructions: "<p>Vérifiez que le script a reçu le bon nombre d'arguments: <code>if [ $# -ne 2 ]; then echo 'Usage: ...'; exit 1; fi</code></p>",
    hints: "$# contient le nombre d'arguments passés au script",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "if [ $# -"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 8,
    exercise_number: 6,
    title: "Nettoyer à la sortie",
    description: "Utilisez trap pour nettoyer",
    instructions: "<p>Utilisez <code>trap 'rm -f temp_*' EXIT</code> pour nettoyer les fichiers temporaires à la sortie.</p>",
    hints: "trap exécute des commandes lors de signaux (EXIT, INT, TERM, etc.)",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "trap"
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 8,
    exercise_number: 7,
    title: "Charger des modules",
    description: "Chargez des modules logiciels",
    instructions: "<p>Utilisez <code>module load nom_module</code> pour charger un logiciel.</p>",
    hints: "module avail liste les modules disponibles",
    validation_type: "command",
    validation_data: JSON.stringify({
      expected_command: "module load python",
      alternatives: ["module load gcc", "module load openmpi"]
    }),
    points: 15,
    difficulty: "easy"
  },
  {
    week_number: 8,
    exercise_number: 8,
    title: "Timestamp dans les logs",
    description: "Ajoutez des timestamps",
    instructions: "<p>Créez une fonction log: <code>log() { echo \"[$(date '+%Y-%m-%d %H:%M:%S')] $*\"; }</code></p>",
    hints: "Utile pour savoir quand chaque étape a été exécutée",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "date"
    }),
    points: 25,
    difficulty: "hard"
  },
  {
    week_number: 8,
    exercise_number: 9,
    title: "Vérifier les fichiers d'entrée",
    description: "Vérifiez l'existence des fichiers requis",
    instructions: "<p>Avant de commencer: <code>if [ ! -f input.txt ]; then echo 'Fichier manquant'; exit 1; fi</code></p>",
    hints: "-f teste l'existence d'un fichier, ! inverse le test",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "if [ ! -f"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 8,
    exercise_number: 10,
    title: "Variables de configuration",
    description: "Créez une section de configuration",
    instructions: "<p>Définissez vos variables en haut du script: INPUT_DIR, OUTPUT_DIR, MAX_THREADS, etc.</p>",
    hints: "Facilite la modification des paramètres sans chercher dans tout le script",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "INPUT_DIR"
    }),
    points: 20,
    difficulty: "medium"
  },
  {
    week_number: 8,
    exercise_number: 11,
    title: "Pipeline de jobs",
    description: "Créez un pipeline avec dépendances",
    instructions: "<p>Soumettez 3 jobs avec dépendances: JOB2 après JOB1, JOB3 après JOB2.</p>",
    hints: "Utilisez --dependency=afterok et capturez les job IDs",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "dependency"
    }),
    points: 30,
    difficulty: "hard"
  },
  {
    week_number: 8,
    exercise_number: 12,
    title: "Projet final complet",
    description: "Créez un workflow complet de traitement de données",
    instructions: `
      <p>Créez un workflow complet qui:</p>
      <ul>
        <li>Vérifie les fichiers d'entrée</li>
        <li>Soumet un job array pour traiter plusieurs fichiers</li>
        <li>Soumet un job de consolidation après le array</li>
        <li>Génère un rapport final</li>
        <li>Nettoie les fichiers temporaires</li>
        <li>Envoie une notification email</li>
      </ul>
      <p>Le workflow doit gérer les erreurs et logger toutes les étapes.</p>
    `,
    hints: "Combinez tout ce que vous avez appris: scripts bash, SLURM, gestion d'erreurs, dépendances",
    validation_type: "output",
    validation_data: JSON.stringify({
      expected_output: "workflow"
    }),
    points: 50,
    difficulty: "hard"
  }
];

async function seedAdvancedExercises() {
  console.log('Initializing database...');
  await db.initialize();

  console.log('\nSeeding advanced exercises...');
  const allExercises = [...week4Exercises, ...week5Exercises, ...week6Exercises, ...week7Exercises, ...week8Exercises];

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

  console.log('\n✅ Advanced exercises seeded successfully!');
  console.log(`   - ${allExercises.length} exercises added`);

  process.exit(0);
}

seedAdvancedExercises().catch(err => {
  console.error('Error seeding advanced exercises:', err);
  process.exit(1);
});
