const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../database/training.db');
const db = new sqlite3.Database(dbPath);

function runQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

async function addEnglishTranslations() {
  console.log('Adding English translation columns...');

  // Add columns for weeks table
  const weekColumns = [
    'ALTER TABLE weeks ADD COLUMN title_en TEXT',
    'ALTER TABLE weeks ADD COLUMN description_en TEXT',
    'ALTER TABLE weeks ADD COLUMN content_en TEXT'
  ];

  // Add columns for exercises table
  const exerciseColumns = [
    'ALTER TABLE exercises ADD COLUMN title_en TEXT',
    'ALTER TABLE exercises ADD COLUMN description_en TEXT',
    'ALTER TABLE exercises ADD COLUMN instructions_en TEXT',
    'ALTER TABLE exercises ADD COLUMN hints_en TEXT'
  ];

  const allColumns = [...weekColumns, ...exerciseColumns];

  for (const sql of allColumns) {
    try {
      await runQuery(sql);
      console.log('✓', sql);
    } catch (error) {
      // Column might already exist, that's OK
      if (!error.message.includes('duplicate column name')) {
        console.error('Error:', error.message);
      }
    }
  }

  console.log('\n✅ Columns added successfully!');
  console.log('\nNow populating English translations...\n');

  // Populate Week 1 translations
  await runQuery(`UPDATE weeks SET
    title_en = 'Introduction to Bash',
    description_en = 'Discover basic Bash shell commands and file system navigation',
    content_en = '<h3>Week objectives</h3>
<ul>
  <li>Understand how Bash shell works</li>
  <li>Master navigation commands</li>
  <li>Learn to manipulate basic files and directories</li>
</ul>

<h3>Essential commands</h3>
<ul>
  <li><code>pwd</code> - Display current directory</li>
  <li><code>ls</code> - List files and directories</li>
  <li><code>cd</code> - Change directory</li>
  <li><code>mkdir</code> - Create directory</li>
  <li><code>touch</code> - Create empty file</li>
  <li><code>echo</code> - Display text</li>
  <li><code>cat</code> - Display file content</li>
</ul>'
    WHERE week_number = 1`);

  // Populate Week 2 translations
  await runQuery(`UPDATE weeks SET
    title_en = 'File Manipulation',
    description_en = 'Learn to copy, move, delete files and manage permissions',
    content_en = '<h3>Week objectives</h3>
<ul>
  <li>Master file manipulation commands</li>
  <li>Understand Unix permissions</li>
  <li>Use wildcards and patterns</li>
</ul>

<h3>Essential commands</h3>
<ul>
  <li><code>cp</code> - Copy files and directories</li>
  <li><code>mv</code> - Move or rename</li>
  <li><code>rm</code> - Delete files</li>
  <li><code>chmod</code> - Change permissions</li>
  <li><code>chown</code> - Change owner</li>
</ul>'
    WHERE week_number = 2`);

  // Populate Week 3 translations
  await runQuery(`UPDATE weeks SET
    title_en = 'Redirections and Pipes',
    description_en = 'Combine commands and redirect input/output',
    content_en = '<h3>Week objectives</h3>
<ul>
  <li>Understand input/output redirections</li>
  <li>Use pipes to combine commands</li>
  <li>Master text filters</li>
</ul>

<h3>Essential commands</h3>
<ul>
  <li><code>></code> and <code>>></code> - Output redirection</li>
  <li><code>&lt;</code> - Input redirection</li>
  <li><code>|</code> - Pipe</li>
  <li><code>grep</code> - Search text</li>
  <li><code>sort</code>, <code>uniq</code>, <code>wc</code> - Filters</li>
</ul>'
    WHERE week_number = 3`);

  console.log('✓ Week 1-3 translations added');

  // Add sample exercise translations for Week 1
  const exercisesWeek1 = [
    { num: 1, title: 'Where am I?', desc: 'Display your current working directory', instructions: 'Use the command that shows your current position in the file system.', hints: 'Think about "print working directory"' },
    { num: 2, title: 'List files', desc: 'List files in current directory', instructions: 'Use the command to list files and directories.', hints: 'This command starts with "l"' },
    { num: 3, title: 'Go home', desc: 'Return to home directory', instructions: 'Use the command to change directory to your home.', hints: 'cd without arguments goes home' }
  ];

  for (const ex of exercisesWeek1) {
    await runQuery(`UPDATE exercises SET
      title_en = ?,
      description_en = ?,
      instructions_en = ?,
      hints_en = ?
      WHERE week_number = 1 AND exercise_number = ?`,
      [ex.title, ex.desc, ex.instructions, ex.hints, ex.num]);
  }

  console.log('✓ Sample exercise translations added (Week 1, exercises 1-3)');
  console.log('\n✅ Migration complete!');
  console.log('\n📝 Note: Only Weeks 1-3 and first 3 exercises have been translated.');
  console.log('You need to translate the remaining weeks and exercises manually or run additional migration scripts.');

  db.close();
  process.exit(0);
}

addEnglishTranslations().catch(error => {
  console.error('Migration error:', error);
  process.exit(1);
});
