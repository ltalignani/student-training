const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, '..', 'database', 'training.db');
const db = new sqlite3.Database(dbPath);

console.log('Enriching training content from mkdocs materials...\n');

// Enhanced week content with more detailed explanations
const enrichedWeekContent = {
  1: {
    fr: `
      <h3>Objectifs de la semaine</h3>
      <ul>
        <li>Comprendre le fonctionnement du shell Bash et son rôle dans les systèmes UNIX</li>
        <li>Maîtriser les commandes de navigation dans le système de fichiers</li>
        <li>Apprendre à manipuler les fichiers et répertoires de base</li>
        <li>Utiliser les pages de manuel (man) pour obtenir de l'aide</li>
      </ul>

      <h3>Commandes essentielles</h3>
      <ul>
        <li><code>pwd</code> - Afficher le répertoire courant (Print Working Directory)</li>
        <li><code>ls</code> - Lister les fichiers et répertoires
          <ul>
            <li><code>ls -l</code> : format long (permissions, propriétaire, taille, date)</li>
            <li><code>ls -a</code> : afficher les fichiers cachés (commençant par .)</li>
            <li><code>ls -h</code> : tailles en format lisible (avec -l)</li>
          </ul>
        </li>
        <li><code>cd</code> - Changer de répertoire (Change Directory)
          <ul>
            <li><code>cd ~</code> : aller au répertoire personnel</li>
            <li><code>cd ..</code> : remonter d'un niveau</li>
            <li><code>cd -</code> : revenir au répertoire précédent</li>
          </ul>
        </li>
        <li><code>mkdir</code> - Créer un répertoire
          <ul>
            <li><code>mkdir -p</code> : créer les répertoires parents si nécessaire</li>
          </ul>
        </li>
        <li><code>touch</code> - Créer un fichier vide ou mettre à jour l'horodatage</li>
        <li><code>echo</code> - Afficher du texte dans le terminal</li>
        <li><code>cat</code> - Afficher le contenu d'un fichier</li>
        <li><code>man</code> - Afficher le manuel d'une commande</li>
      </ul>

      <h3>Syntaxe générale des commandes</h3>
      <pre><code>commande [options] [arguments]</code></pre>

      <p><strong>Exemples:</strong></p>
      <pre><code>ls -la /home          # Liste détaillée de /home
mkdir -p docs/2024    # Crée docs et docs/2024
cat file.txt          # Affiche le contenu de file.txt</code></pre>

      <h3>Navigation dans les pages man</h3>
      <ul>
        <li>Flèches ou <code>j/k</code> : défiler haut/bas</li>
        <li><code>Espace</code> : page suivante</li>
        <li><code>/motif</code> : rechercher</li>
        <li><code>q</code> : quitter</li>
      </ul>
    `,
    en: `
      <h3>Week Objectives</h3>
      <ul>
        <li>Understand how the Bash shell works and its role in UNIX systems</li>
        <li>Master file system navigation commands</li>
        <li>Learn to manipulate basic files and directories</li>
        <li>Use manual pages (man) to get help</li>
      </ul>

      <h3>Essential Commands</h3>
      <ul>
        <li><code>pwd</code> - Print Working Directory
        </li>
        <li><code>ls</code> - List directory contents
          <ul>
            <li><code>ls -l</code>: long format (permissions, owner, size, date)</li>
            <li><code>ls -a</code>: show hidden files (starting with .)</li>
            <li><code>ls -h</code>: human-readable sizes (with -l)</li>
          </ul>
        </li>
        <li><code>cd</code> - Change Directory
          <ul>
            <li><code>cd ~</code>: go to home directory</li>
            <li><code>cd ..</code>: go up one level</li>
            <li><code>cd -</code>: go to previous directory</li>
          </ul>
        </li>
        <li><code>mkdir</code> - Make directory
          <ul>
            <li><code>mkdir -p</code>: create parent directories as needed</li>
          </ul>
        </li>
        <li><code>touch</code> - Create empty file or update timestamp</li>
        <li><code>echo</code> - Display text in the terminal</li>
        <li><code>cat</code> - Display file content</li>
        <li><code>man</code> - Display command manual</li>
      </ul>

      <h3>General Command Syntax</h3>
      <pre><code>command [options] [arguments]</code></pre>

      <p><strong>Examples:</strong></p>
      <pre><code>ls -la /home          # Detailed listing of /home
mkdir -p docs/2024    # Creates docs and docs/2024
cat file.txt          # Displays content of file.txt</code></pre>

      <h3>Navigating man Pages</h3>
      <ul>
        <li>Arrow keys or <code>j/k</code>: scroll up/down</li>
        <li><code>Space</code>: next page</li>
        <li><code>/pattern</code>: search</li>
        <li><code>q</code>: quit</li>
      </ul>
    `
  },
  2: {
    fr: `
      <h3>Objectifs de la semaine</h3>
      <ul>
        <li>Maîtriser les opérations sur les fichiers (copie, déplacement, suppression)</li>
        <li>Comprendre le système de permissions UNIX</li>
        <li>Apprendre à rechercher des fichiers efficacement</li>
        <li>Utiliser les wildcards pour la sélection de fichiers</li>
      </ul>

      <h3>Commandes essentielles</h3>
      <ul>
        <li><code>cp</code> - Copier des fichiers/répertoires
          <ul>
            <li><code>cp -r</code> : copie récursive (pour les répertoires)</li>
            <li><code>cp -i</code> : mode interactif (demander avant d'écraser)</li>
            <li><code>cp -v</code> : mode verbeux (afficher ce qui est copié)</li>
          </ul>
        </li>
        <li><code>mv</code> - Déplacer/renommer des fichiers
          <ul>
            <li><code>mv fichier.txt nouveau_nom.txt</code> : renommer</li>
            <li><code>mv fichier.txt /autre/repertoire/</code> : déplacer</li>
          </ul>
        </li>
        <li><code>rm</code> - Supprimer des fichiers
          <ul>
            <li><code>rm -r</code> : suppression récursive</li>
            <li><code>rm -f</code> : forcer (pas de confirmation)</li>
            <li><strong>⚠️ Attention</strong> : <code>rm</code> est irréversible!</li>
          </ul>
        </li>
        <li><code>find</code> - Rechercher des fichiers
          <ul>
            <li><code>find . -name "*.txt"</code> : fichiers .txt</li>
            <li><code>find /home -type d</code> : répertoires uniquement</li>
          </ul>
        </li>
        <li><code>grep</code> - Rechercher dans les fichiers
          <ul>
            <li><code>grep -i</code> : insensible à la casse</li>
            <li><code>grep -r</code> : recherche récursive</li>
            <li><code>grep -n</code> : afficher les numéros de ligne</li>
          </ul>
        </li>
        <li><code>chmod</code> - Modifier les permissions
          <ul>
            <li><code>chmod 755 script.sh</code> : rwxr-xr-x</li>
            <li><code>chmod +x script.sh</code> : ajouter exécution</li>
          </ul>
        </li>
      </ul>

      <h3>Wildcards (caractères génériques)</h3>
      <ul>
        <li><code>*</code> : correspond à zéro ou plusieurs caractères</li>
        <li><code>?</code> : correspond à un seul caractère</li>
        <li><code>[abc]</code> : correspond à a, b ou c</li>
        <li><code>[0-9]</code> : correspond à un chiffre</li>
      </ul>

      <p><strong>Exemples:</strong></p>
      <pre><code>ls *.txt              # Tous les fichiers .txt
cp file?.txt backup/  # file1.txt, fileA.txt, etc.
rm [0-9]*.log         # Fichiers log commençant par un chiffre</code></pre>

      <h3>Permissions UNIX</h3>
      <p>Format: <code>rwxrwxrwx</code> (propriétaire groupe autres)</p>
      <ul>
        <li><code>r</code> : lecture (4)</li>
        <li><code>w</code> : écriture (2)</li>
        <li><code>x</code> : exécution (1)</li>
      </ul>
    `,
    en: `
      <h3>Week Objectives</h3>
      <ul>
        <li>Master file operations (copy, move, delete)</li>
        <li>Understand the UNIX permission system</li>
        <li>Learn to search for files efficiently</li>
        <li>Use wildcards for file selection</li>
      </ul>

      <h3>Essential Commands</h3>
      <ul>
        <li><code>cp</code> - Copy files/directories
          <ul>
            <li><code>cp -r</code>: recursive copy (for directories)</li>
            <li><code>cp -i</code>: interactive mode (ask before overwrite)</li>
            <li><code>cp -v</code>: verbose mode (show what's copied)</li>
          </ul>
        </li>
        <li><code>mv</code> - Move/rename files
          <ul>
            <li><code>mv file.txt new_name.txt</code>: rename</li>
            <li><code>mv file.txt /other/directory/</code>: move</li>
          </ul>
        </li>
        <li><code>rm</code> - Remove files
          <ul>
            <li><code>rm -r</code>: recursive deletion</li>
            <li><code>rm -f</code>: force (no confirmation)</li>
            <li><strong>⚠️ Warning</strong>: <code>rm</code> is irreversible!</li>
          </ul>
        </li>
        <li><code>find</code> - Search for files
          <ul>
            <li><code>find . -name "*.txt"</code>: .txt files</li>
            <li><code>find /home -type d</code>: directories only</li>
          </ul>
        </li>
        <li><code>grep</code> - Search in files
          <ul>
            <li><code>grep -i</code>: case insensitive</li>
            <li><code>grep -r</code>: recursive search</li>
            <li><code>grep -n</code>: show line numbers</li>
          </ul>
        </li>
        <li><code>chmod</code> - Change permissions
          <ul>
            <li><code>chmod 755 script.sh</code>: rwxr-xr-x</li>
            <li><code>chmod +x script.sh</code>: add execution</li>
          </ul>
        </li>
      </ul>

      <h3>Wildcards (glob patterns)</h3>
      <ul>
        <li><code>*</code>: matches zero or more characters</li>
        <li><code>?</code>: matches exactly one character</li>
        <li><code>[abc]</code>: matches a, b, or c</li>
        <li><code>[0-9]</code>: matches a digit</li>
      </ul>

      <p><strong>Examples:</strong></p>
      <pre><code>ls *.txt              # All .txt files
cp file?.txt backup/  # file1.txt, fileA.txt, etc.
rm [0-9]*.log         # Log files starting with a digit</code></pre>

      <h3>UNIX Permissions</h3>
      <p>Format: <code>rwxrwxrwx</code> (owner group others)</p>
      <ul>
        <li><code>r</code>: read (4)</li>
        <li><code>w</code>: write (2)</li>
        <li><code>x</code>: execute (1)</li>
      </ul>
    `
  },
  3: {
    fr: `
      <h3>Objectifs de la semaine</h3>
      <ul>
        <li>Maîtriser les redirections d'entrée/sortie</li>
        <li>Combiner des commandes avec des pipes</li>
        <li>Traiter efficacement les flux de données</li>
        <li>Utiliser les commandes de traitement de texte</li>
      </ul>

      <h3>Redirections</h3>
      <ul>
        <li><code>&gt;</code> - Rediriger la sortie (écrase le fichier)
          <pre><code>echo "Hello" &gt; file.txt</code></pre>
        </li>
        <li><code>&gt;&gt;</code> - Ajouter à un fichier
          <pre><code>echo "World" &gt;&gt; file.txt</code></pre>
        </li>
        <li><code>&lt;</code> - Rediriger l'entrée
          <pre><code>sort &lt; unsorted.txt</code></pre>
        </li>
        <li><code>2&gt;</code> - Rediriger les erreurs
          <pre><code>command 2&gt; errors.log</code></pre>
        </li>
        <li><code>&amp;&gt;</code> ou <code>2&gt;&amp;1</code> - Rediriger tout
          <pre><code>command &amp;&gt; all_output.log</code></pre>
        </li>
      </ul>

      <h3>Pipes (|)</h3>
      <p>Connecter la sortie d'une commande à l'entrée d'une autre:</p>
      <pre><code>command1 | command2 | command3</code></pre>

      <p><strong>Exemples courants:</strong></p>
      <pre><code>cat file.txt | grep "error" | wc -l
ls -l | sort -k5 -n | tail -n 5
ps aux | grep python | awk '{print $2}'</code></pre>

      <h3>Commandes de traitement</h3>
      <ul>
        <li><code>sort</code> - Trier les lignes
          <ul>
            <li><code>sort -r</code> : ordre inverse</li>
            <li><code>sort -n</code> : tri numérique</li>
            <li><code>sort -u</code> : supprimer les doublons</li>
          </ul>
        </li>
        <li><code>uniq</code> - Supprimer les doublons adjacents
          <ul>
            <li><code>uniq -c</code> : compter les occurrences</li>
            <li><code>uniq -d</code> : afficher uniquement les doublons</li>
          </ul>
        </li>
        <li><code>wc</code> - Compter lignes/mots/caractères
          <ul>
            <li><code>wc -l</code> : lignes uniquement</li>
            <li><code>wc -w</code> : mots uniquement</li>
            <li><code>wc -c</code> : caractères uniquement</li>
          </ul>
        </li>
        <li><code>head</code> - Premières lignes (défaut: 10)
          <pre><code>head -n 20 file.txt</code></pre>
        </li>
        <li><code>tail</code> - Dernières lignes
          <pre><code>tail -n 20 file.txt
tail -f logfile.txt  # Suivre les changements</code></pre>
        </li>
        <li><code>tee</code> - Dupliquer la sortie
          <pre><code>command | tee output.txt | grep "error"</code></pre>
        </li>
      </ul>
    `,
    en: `
      <h3>Week Objectives</h3>
      <ul>
        <li>Master input/output redirections</li>
        <li>Combine commands with pipes</li>
        <li>Process data streams efficiently</li>
        <li>Use text processing commands</li>
      </ul>

      <h3>Redirections</h3>
      <ul>
        <li><code>&gt;</code> - Redirect output (overwrite file)
          <pre><code>echo "Hello" &gt; file.txt</code></pre>
        </li>
        <li><code>&gt;&gt;</code> - Append to file
          <pre><code>echo "World" &gt;&gt; file.txt</code></pre>
        </li>
        <li><code>&lt;</code> - Redirect input
          <pre><code>sort &lt; unsorted.txt</code></pre>
        </li>
        <li><code>2&gt;</code> - Redirect errors
          <pre><code>command 2&gt; errors.log</code></pre>
        </li>
        <li><code>&amp;&gt;</code> or <code>2&gt;&amp;1</code> - Redirect everything
          <pre><code>command &amp;&gt; all_output.log</code></pre>
        </li>
      </ul>

      <h3>Pipes (|)</h3>
      <p>Connect output of one command to input of another:</p>
      <pre><code>command1 | command2 | command3</code></pre>

      <p><strong>Common examples:</strong></p>
      <pre><code>cat file.txt | grep "error" | wc -l
ls -l | sort -k5 -n | tail -n 5
ps aux | grep python | awk '{print $2}'</code></pre>

      <h3>Processing Commands</h3>
      <ul>
        <li><code>sort</code> - Sort lines
          <ul>
            <li><code>sort -r</code>: reverse order</li>
            <li><code>sort -n</code>: numeric sort</li>
            <li><code>sort -u</code>: remove duplicates</li>
          </ul>
        </li>
        <li><code>uniq</code> - Remove adjacent duplicates
          <ul>
            <li><code>uniq -c</code>: count occurrences</li>
            <li><code>uniq -d</code>: show only duplicates</li>
          </ul>
        </li>
        <li><code>wc</code> - Count lines/words/characters
          <ul>
            <li><code>wc -l</code>: lines only</li>
            <li><code>wc -w</code>: words only</li>
            <li><code>wc -c</code>: characters only</li>
          </ul>
        </li>
        <li><code>head</code> - First lines (default: 10)
          <pre><code>head -n 20 file.txt</code></pre>
        </li>
        <li><code>tail</code> - Last lines
          <pre><code>tail -n 20 file.txt
tail -f logfile.txt  # Follow changes</code></pre>
        </li>
        <li><code>tee</code> - Duplicate output
          <pre><code>command | tee output.txt | grep "error"</code></pre>
        </li>
      </ul>
    `
  }
};

async function updateWeekContent(weekNum, contentFr, contentEn) {
  return new Promise((resolve) => {
    db.run(
      'UPDATE weeks SET content = ?, content_en = ? WHERE week_number = ?',
      [contentFr, contentEn, weekNum],
      (err) => {
        if (err) {
          console.error(`  ✗ Week ${weekNum}: ${err.message}`);
        } else {
          console.log(`  ✓ Week ${weekNum}: Content enriched`);
        }
        resolve();
      }
    );
  });
}

async function enrichWeeks() {
  console.log('Enriching week content...\n');

  for (const [weekNum, content] of Object.entries(enrichedWeekContent)) {
    await updateWeekContent(parseInt(weekNum), content.fr, content.en);
  }

  console.log('\n✅ Week content enriched!\n');
}

// Run the enrichment
enrichWeeks().then(() => {
  console.log('Content enrichment complete!');
  db.close();
}).catch((err) => {
  console.error('Error:', err);
  db.close();
});
