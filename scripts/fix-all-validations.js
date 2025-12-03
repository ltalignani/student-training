const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database', 'training.db');
const db = new sqlite3.Database(dbPath);

console.log('Fixing all exercise validations...\n');

// Validation fixes for exercises that need different validation types
const validationFixes = [
  // Week 1: Navigation basics
  { id: 1, type: 'regex', data: { pattern: 'pwd|/[\\w/-]+', flags: 'i' }, reason: 'Check pwd was executed' },
  { id: 2, type: 'regex', data: { pattern: 'ls', flags: 'i' }, reason: 'Check ls output' },
  { id: 3, type: 'file_exists', data: { filename: 'projects' }, reason: 'Check directory was created' },
  { id: 4, type: 'regex', data: { pattern: 'projects', flags: 'i' }, reason: 'Check navigation to projects' },
  { id: 5, type: 'file_exists', data: { filename: 'readme.txt' }, reason: 'Check file was created' },
  { id: 6, type: 'output', data: { expected_output: 'Hello World' }, reason: 'Check echo output' },
  { id: 7, type: 'regex', data: { pattern: 'ls.*-l|total|drwx|\\-rw', flags: 'i' }, reason: 'Check ls -l output' },
  { id: 8, type: 'regex', data: { pattern: '\\.\\w+|hidden', flags: 'i' }, reason: 'Check hidden files shown' },
  { id: 9, type: 'regex', data: { pattern: 'cd\\.\\.|\\.\\.', flags: 'i' }, reason: 'Check cd ..' },
  { id: 10, type: 'regex', data: { pattern: '/home|/usr|/var|/tmp|/', flags: 'i' }, reason: 'Check absolute path used' },
  { id: 11, type: 'file_exists', data: { filename: 'project1' }, reason: 'Check directories created' },
  { id: 12, type: 'regex', data: { pattern: 'man.*ls|NAME|SYNOPSIS|DESCRIPTION', flags: 'i' }, reason: 'Check man command' },

  // Week 2: File manipulation
  { id: 13, type: 'file_exists', data: { filename: 'backup.txt' }, reason: 'Check file copied' },
  { id: 14, type: 'file_exists', data: { filename: 'newname.txt' }, reason: 'Check file renamed' },
  { id: 15, type: 'regex', data: { pattern: 'rm|removed|delete', flags: 'i' }, reason: 'Check file removed' },
  { id: 16, type: 'file_exists', data: { filename: 'backup' }, reason: 'Check directory copied' },
  { id: 17, type: 'regex', data: { pattern: 'find|\\./|\\w+\\.txt', flags: 'i' }, reason: 'Check find output' },
  { id: 18, type: 'output', data: { expected_output: 'Hello' }, reason: 'Check cat output' },
  { id: 19, type: 'output', data: { expected_output: 'error' }, reason: 'Check grep found text' },
  { id: 20, type: 'regex', data: { pattern: 'ls.*-l.*rw|chmod|permission', flags: 'i' }, reason: 'Check permissions' },
  { id: 21, type: 'regex', data: { pattern: 'chmod|755|rwx', flags: 'i' }, reason: 'Check chmod executed' },
  { id: 22, type: 'regex', data: { pattern: 'wc|\\d+.*\\d+.*\\d+|\\d+\\s+\\d+', flags: 'i' }, reason: 'Check wc output' },
  { id: 23, type: 'regex', data: { pattern: '\\.log|log', flags: 'i' }, reason: 'Check log files listed' },
  { id: 24, type: 'regex', data: { pattern: 'rm.*-r|rmdir|removed', flags: 'i' }, reason: 'Check directory removed' },

  // Week 3: Redirection and Pipes
  { id: 25, type: 'file_content', data: { expected_content: 'output' }, reason: 'Check redirection created file' },
  { id: 26, type: 'file_content', data: { expected_content: 'additional' }, reason: 'Check append' },
  { id: 27, type: 'regex', data: { pattern: 'cat.*\\||\\|.*sort|pipe', flags: 'i' }, reason: 'Check pipe used' },
  { id: 28, type: 'output', data: { expected_output: 'sorted' }, reason: 'Check sort output' },
  { id: 29, type: 'output', data: { expected_output: 'unique' }, reason: 'Check uniq output' },
  { id: 30, type: 'regex', data: { pattern: 'head|tail|first|last', flags: 'i' }, reason: 'Check head/tail' },
  { id: 31, type: 'regex', data: { pattern: 'wc|\\d+', flags: 'i' }, reason: 'Check wc count' },
  { id: 32, type: 'file_exists', data: { filename: 'output.txt' }, reason: 'Check tee created file' },
  { id: 33, type: 'regex', data: { pattern: '2>|stderr|error', flags: 'i' }, reason: 'Check error redirect' },
  { id: 34, type: 'regex', data: { pattern: '&>|2>&1|both', flags: 'i' }, reason: 'Check both redirected' },
  { id: 35, type: 'regex', data: { pattern: '\\||pipeline|multiple', flags: 'i' }, reason: 'Check pipeline' },
  { id: 36, type: 'output', data: { expected_output: 'error' }, reason: 'Check grep in pipe' }
];

async function updateValidation(fix) {
  return new Promise((resolve) => {
    db.run(
      'UPDATE exercises SET validation_type = ?, validation_data = ? WHERE id = ?',
      [fix.type, JSON.stringify(fix.data), fix.id],
      (err) => {
        if (err) {
          console.error(`  ✗ Exercise ${fix.id}: ${err.message}`);
        } else {
          console.log(`  ✓ Exercise ${fix.id}: ${fix.type} - ${fix.reason}`);
        }
        resolve();
      }
    );
  });
}

async function fixAll() {
  console.log('Applying validation fixes...\n');

  for (const fix of validationFixes) {
    await updateValidation(fix);
  }

  console.log('\n✅ All week 1-3 validations fixed!');
  console.log('\nNote: Weeks 4-8 (SLURM exercises) keep their original validation');
  console.log('as they are simulation-based and use command validation.\n');
}

fixAll().then(() => {
  db.close();
}).catch((err) => {
  console.error('Error:', err);
  db.close();
});
