const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database', 'training.db');
const db = new sqlite3.Database(dbPath);

// Complete translations for all weeks
const weekTranslations = {
  6: {
    title: 'SLURM Job Submission',
    description: 'Master job submission and management on a SLURM cluster',
    content: 'Learn how to submit, monitor, and manage jobs on SLURM'
  }
};

// Complete translations for all remaining exercises
const exerciseTranslations = {
  90: { title: 'Clean up on exit', description: 'Clean up resources when script exits', instructions: 'Use trap to clean up when your script exits' },
  93: { title: 'Validate input files', description: 'Check if input files exist', instructions: 'Validate that required input files exist before processing' },
  101: { title: 'Create Markdown file', description: 'Create a markdown file', instructions: 'Create a new Markdown format file' },
  105: { title: 'Recursive listing', description: 'List files recursively', instructions: 'List all files in a directory tree recursively' },
  107: { title: 'Previous directory', description: 'Return to previous directory', instructions: 'Go back to the previous working directory' },
  108: { title: 'Create multiple files', description: 'Create several files at once', instructions: 'Create multiple files with a single command' },
  114: { title: 'Create complex structure', description: 'Create a complex directory structure', instructions: 'Create a complex directory hierarchy with multiple levels' },
  117: { title: 'Do not overwrite', description: 'Copy without overwriting', instructions: 'Copy files without overwriting existing ones' },
  123: { title: 'Force remove', description: 'Force remove without prompting', instructions: 'Remove files forcefully without confirmation prompts' },
  127: { title: 'Cat with line numbers', description: 'Display file with line numbers', instructions: 'Display a file with line numbers' },
  128: { title: 'Head first lines', description: 'Display first lines of a file', instructions: 'Show the first lines of a file' },
  129: { title: 'Tail last lines', description: 'Display last lines of a file', instructions: 'Show the last lines of a file' },
  131: { title: 'Less advanced paging', description: 'Use less for advanced paging', instructions: 'Use less to paginate and navigate through a file' },
  133: { title: 'Input redirection', description: 'Redirect standard input', instructions: 'Redirect input from a file to a command' },
  134: { title: 'Separate stdout/stderr', description: 'Separate standard output and error', instructions: 'Redirect stdout and stderr to different files' },
  141: { title: 'Filter directories', description: 'Filter only directories', instructions: 'List only directories, not files' },
  146: { title: 'Numeric sort', description: 'Sort numerically', instructions: 'Sort data numerically instead of alphabetically' },
  150: { title: 'Count characters', description: 'Count characters in a file', instructions: 'Count the number of characters in a file using wc' }
};

function runQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

async function translateWeeks() {
  console.log('Updating remaining weeks...\n');

  for (const [weekNum, translations] of Object.entries(weekTranslations)) {
    await runQuery(
      `UPDATE weeks SET title = ?, description = ?, content = ? WHERE week_number = ?`,
      [translations.title, translations.description, translations.content, weekNum]
    );
    console.log(`✅ Week ${weekNum}: ${translations.title}`);
  }

  console.log('');
}

async function translateExercises() {
  console.log('Updating remaining exercises...\n');

  for (const [exId, translations] of Object.entries(exerciseTranslations)) {
    const updates = [];
    const values = [];

    if (translations.title) {
      updates.push('title = ?');
      values.push(translations.title);
    }
    if (translations.description) {
      updates.push('description = ?');
      values.push(translations.description);
    }
    if (translations.instructions) {
      updates.push('instructions = ?');
      values.push(translations.instructions);
    }

    values.push(exId);

    await runQuery(
      `UPDATE exercises SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
    console.log(`✅ Exercise ${exId}: ${translations.title}`);
  }

  console.log('');
}

async function verifyCompletion() {
  return new Promise((resolve, reject) => {
    db.all(
      `SELECT id, title FROM exercises WHERE
       title LIKE '%é%' OR title LIKE '%è%' OR title LIKE '%à%' OR
       title LIKE '%ê%' OR title LIKE '%ç%' OR title LIKE '%ô%'`,
      [],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
}

async function main() {
  console.log('='.repeat(60));
  console.log('Complete English Migration');
  console.log('='.repeat(60) + '\n');

  try {
    await translateWeeks();
    await translateExercises();

    // Verify no French remains
    const remaining = await verifyCompletion();

    if (remaining.length > 0) {
      console.log('⚠️  Warning: Some French content still remains:\n');
      remaining.forEach(ex => {
        console.log(`   - Exercise ${ex.id}: ${ex.title}`);
      });
      console.log('');
    } else {
      console.log('✅ No French content detected!\n');
    }

    console.log('='.repeat(60));
    console.log('✅ Migration completed!');
    console.log('='.repeat(60));

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  } finally {
    db.close();
  }
}

main();
