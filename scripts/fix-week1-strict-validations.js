const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database', 'training.db');
const db = new sqlite3.Database(dbPath);

console.log('Applying STRICT validations for Week 1 exercises...\n');

// The key insight: we need to verify the EXACT command was typed,
// by looking for it in the terminal output (which includes the command echo)

const strictValidations = [
  // Exercise 1: pwd - check command appears in output
  {
    id: 1,
    type: 'regex',
    data: { pattern: '\\bpwd\\b', flags: 'i' },
    reason: 'Check pwd command was executed'
  },

  // Exercise 2: ls - check exact command
  {
    id: 2,
    type: 'regex',
    data: { pattern: '\\bls\\b(?!\\s*-[a-z])', flags: 'i' },
    reason: 'Check ls without options (not ls -l, etc.)'
  },

  // Exercise 3: mkdir projects - MUST be exactly this
  {
    id: 3,
    type: 'regex',
    data: { pattern: 'mkdir\\s+projects\\b', flags: 'i' },
    reason: 'Check EXACT command: mkdir projects'
  },

  // Exercise 4: cd projects - MUST navigate to projects
  {
    id: 4,
    type: 'regex',
    data: { pattern: 'cd\\s+projects\\b', flags: 'i' },
    reason: 'Check EXACT command: cd projects'
  },

  // Exercise 5: touch readme.txt - MUST be this exact file
  {
    id: 5,
    type: 'regex',
    data: { pattern: 'touch\\s+readme\\.txt\\b', flags: 'i' },
    reason: 'Check EXACT command: touch readme.txt'
  },

  // Exercise 6: echo Hello World - check exact output
  {
    id: 6,
    type: 'output',
    data: { expected_output: 'Hello World' },
    reason: 'Check exact output: Hello World'
  },

  // Exercise 7: ls -l - check command with -l flag
  {
    id: 7,
    type: 'regex',
    data: { pattern: 'ls\\s+-[^\\s]*l', flags: 'i' },
    reason: 'Check ls with -l option (ls -l or ls -la, etc.)'
  },

  // Exercise 8: ls -a - check command with -a flag
  {
    id: 8,
    type: 'regex',
    data: { pattern: 'ls\\s+-[^\\s]*a', flags: 'i' },
    reason: 'Check ls with -a option (ls -a or ls -la, etc.)'
  },

  // Exercise 9: cd .. - MUST go up one level
  {
    id: 9,
    type: 'regex',
    data: { pattern: 'cd\\s+\\.\\.', flags: '' },
    reason: 'Check EXACT command: cd ..'
  },

  // Exercise 10: cd with absolute path - check / at start
  {
    id: 10,
    type: 'regex',
    data: { pattern: 'cd\\s+/[\\w/]+', flags: '' },
    reason: 'Check cd with absolute path (starting with /)'
  },

  // Exercise 11: mkdir -p project1/project2/project3
  {
    id: 11,
    type: 'regex',
    data: { pattern: 'mkdir\\s+-p\\s+\\w+/\\w+/\\w+', flags: 'i' },
    reason: 'Check mkdir -p with nested directories'
  },

  // Exercise 12: man ls - check man command
  {
    id: 12,
    type: 'regex',
    data: { pattern: 'man\\s+ls\\b', flags: 'i' },
    reason: 'Check EXACT command: man ls'
  }
];

async function applyValidation(validation) {
  return new Promise((resolve) => {
    db.run(
      'UPDATE exercises SET validation_type = ?, validation_data = ? WHERE id = ?',
      [validation.type, JSON.stringify(validation.data), validation.id],
      (err) => {
        if (err) {
          console.error(`  ✗ Exercise ${validation.id}: ${err.message}`);
        } else {
          console.log(`  ✓ Exercise ${validation.id}: ${validation.reason}`);
        }
        resolve();
      }
    );
  });
}

async function applyAll() {
  console.log('Applying strict validations...\n');

  for (const validation of strictValidations) {
    await applyValidation(validation);
  }

  console.log('\n✅ Strict validations applied!\n');
  console.log('Key improvements:');
  console.log('- Validates EXACT commands (e.g., "mkdir projects", not just any mkdir)');
  console.log('- Uses word boundaries (\\b) to match whole commands');
  console.log('- Checks for specific options (ls -l, ls -a, mkdir -p)');
  console.log('- Students must follow instructions precisely\n');
}

applyAll().then(() => {
  db.close();
}).catch((err) => {
  console.error('Error:', err);
  db.close();
});
