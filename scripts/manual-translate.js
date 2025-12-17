const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database', 'training.db');
const db = new sqlite3.Database(dbPath);

// Manual translations for weeks
const weekTranslations = {
  5: {
    title: 'Introduction to SLURM',
    description: 'Learn the basics of SLURM workload manager',
    content: 'Introduction to SLURM job scheduling and resource management'
  },
  7: {
    title: 'Advanced SLURM',
    description: 'Advanced SLURM features and optimization',
    content: 'Advanced SLURM techniques for efficient cluster usage'
  },
  8: {
    title: 'Best Practices and Final Project',
    description: 'Best practices and final project',
    content: 'Best practices for Bash and SLURM usage with a final project'
  }
};

// Manual translations for exercises
const exerciseTranslations = {
  11: { title: 'Create multiple directories', description: 'Create several directories at once', instructions: 'Create multiple directories at once' },
  16: { title: 'Copy recursively', description: 'Copy directories recursively', instructions: 'Copy a directory and all its contents' },
  26: { title: 'Append to a file', description: 'Add content to the end of a file', instructions: 'Append text to an existing file' },
  28: { title: 'Sort data', description: 'Sort file contents', instructions: 'Sort the contents of a file' },
  38: { title: 'Make executable', description: 'Make a script executable', instructions: 'Make your script executable using chmod' },
  40: { title: 'Special variables', description: 'Use special bash variables', instructions: 'Learn and use special bash variables like $?, $0, $1' },
  53: { title: 'Specify time limit', description: 'Set job time limit', instructions: 'Specify a time limit for your SLURM job' },
  60: { title: 'Job details', description: 'View detailed job information', instructions: 'Display detailed information about a specific job' },
  61: { title: 'Specify a partition', description: 'Submit to a specific partition', instructions: 'Submit a job to a specific partition' },
  62: { title: 'Request memory', description: 'Request specific memory amount', instructions: 'Request a specific amount of memory for your job' },
  69: { title: 'Submission directory', description: 'Use submission directory variable', instructions: 'Use the SLURM_SUBMIT_DIR variable in your script' },
  71: { title: 'Separate output/error files', description: 'Separate stdout and stderr', instructions: 'Configure separate output and error files' },
  72: { title: 'Quality of service account', description: 'Specify QoS account', instructions: 'Specify a quality of service account' },
  73: { title: 'Dependency afterok', description: 'Job dependency afterok', instructions: 'Create a job that depends on successful completion of another' },
  74: { title: 'Dependency afterany', description: 'Job dependency afterany', instructions: 'Create a job that runs after another regardless of its status' },
  77: { title: 'Specify nodes', description: 'Request specific number of nodes', instructions: 'Request a specific number of nodes for your job' },
  79: { title: 'Detailed history', description: 'View detailed job history', instructions: 'View detailed history of completed jobs' },
  84: { title: 'Job efficiency', description: 'Analyze job efficiency', instructions: 'Analyze the efficiency of a completed job' },
  86: { title: 'Undefined variables', description: 'Handle undefined variables', instructions: 'Write a script that handles undefined variables properly' },
  89: { title: 'Check arguments', description: 'Validate script arguments', instructions: 'Validate that required arguments are provided to your script' }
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
  console.log('Updating weeks...\n');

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
  console.log('Updating exercises...\n');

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

async function main() {
  console.log('='.repeat(60));
  console.log('Manual Translation to English');
  console.log('='.repeat(60) + '\n');

  try {
    await translateWeeks();
    await translateExercises();

    console.log('='.repeat(60));
    console.log('✅ All translations completed!');
    console.log('='.repeat(60));

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  } finally {
    db.close();
  }
}

main();
