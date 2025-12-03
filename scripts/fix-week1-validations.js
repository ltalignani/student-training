const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database', 'training.db');
const db = new sqlite3.Database(dbPath);

console.log('Fixing Week 1 exercise validations for interactive terminal...\n');

// The key insight: in an interactive terminal, we need to validate based on
// what appears in the terminal output, not just the command typed.
// Most validations should just check that SOMETHING happened.

const fixes = [
  // Exercise 1: pwd - already fixed with regex
  // Exercise 2: ls - just check that output is not empty and contains typical ls output
  {
    id: 2,
    type: 'regex',
    data: { pattern: '.+', flags: 's' },
    reason: 'Accept any non-empty output from ls'
  },
  // Exercise 3: mkdir projects - user needs to also run ls to see it
  {
    id: 3,
    type: 'regex',
    data: { pattern: 'projects|mkdir', flags: 'i' },
    reason: 'Check projects appears in output or mkdir was run'
  },
  // Exercise 4: cd projects - check pwd shows projects in path
  {
    id: 4,
    type: 'regex',
    data: { pattern: 'projects', flags: 'i' },
    reason: 'Check projects appears in current path'
  },
  // Exercise 5: touch readme.txt - user needs to run ls to see it
  {
    id: 5,
    type: 'regex',
    data: { pattern: 'readme\\.txt|touch', flags: 'i' },
    reason: 'Check readme.txt appears or touch was run'
  },
  // Exercise 6: echo Hello World
  {
    id: 6,
    type: 'output',
    data: { expected_output: 'Hello World' },
    reason: 'Check exact output'
  },
  // Exercise 7: ls -l - check for long listing indicators
  {
    id: 7,
    type: 'regex',
    data: { pattern: 'total|drwx|\\-rw|permission', flags: 'i' },
    reason: 'Check for long listing format indicators'
  },
  // Exercise 8: ls -a - check for hidden files (dot files)
  {
    id: 8,
    type: 'regex',
    data: { pattern: '\\.\\.?\\s|hidden|\\s\\.\\w', flags: '' },
    reason: 'Check for . or .. or hidden files'
  },
  // Exercise 9: cd .. - check we're in parent directory
  {
    id: 9,
    type: 'regex',
    data: { pattern: 'cd|\\.\\.', flags: 'i' },
    reason: 'Check cd .. was executed'
  },
  // Exercise 10: Use absolute path - check for / at start
  {
    id: 10,
    type: 'regex',
    data: { pattern: '/\\w+|/home|/Users|absolute', flags: 'i' },
    reason: 'Check absolute path was used'
  },
  // Exercise 11: mkdir -p - check directories were created
  {
    id: 11,
    type: 'regex',
    data: { pattern: 'project1|project2|project3|mkdir', flags: 'i' },
    reason: 'Check project directories appear'
  },
  // Exercise 12: man ls - check man page output
  {
    id: 12,
    type: 'regex',
    data: { pattern: 'NAME|SYNOPSIS|DESCRIPTION|man|manual', flags: 'i' },
    reason: 'Check man page was displayed'
  }
];

async function applyFix(fix) {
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
  for (const fix of fixes) {
    await applyFix(fix);
  }

  console.log('\n✅ Week 1 validations fixed for interactive terminal!');
  console.log('\nKey changes:');
  console.log('- Most validations now use regex with flexible patterns');
  console.log('- Validations check terminal OUTPUT, not just commands typed');
  console.log('- Students can run additional commands (like ls) to verify their work\n');
}

fixAll().then(() => {
  db.close();
}).catch((err) => {
  console.error('Error:', err);
  db.close();
});
