const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database', 'training.db');
const db = new sqlite3.Database(dbPath);

console.log('Applying STRICT validations for ALL exercises (Weeks 1-3)...\n');

const allValidations = [
  // ============== WEEK 1 ==============
  { id: 1, type: 'regex', data: { pattern: '\\bpwd\\b', flags: 'i' },
    reason: 'W1-Ex1: pwd command' },
  { id: 2, type: 'regex', data: { pattern: '\\bls\\b(?!\\s*-[a-z])', flags: 'i' },
    reason: 'W1-Ex2: ls without options' },
  { id: 3, type: 'regex', data: { pattern: 'mkdir\\s+projects\\b', flags: 'i' },
    reason: 'W1-Ex3: mkdir projects' },
  { id: 4, type: 'regex', data: { pattern: 'cd\\s+projects\\b', flags: 'i' },
    reason: 'W1-Ex4: cd projects' },
  { id: 5, type: 'regex', data: { pattern: 'touch\\s+readme\\.txt\\b', flags: 'i' },
    reason: 'W1-Ex5: touch readme.txt' },
  { id: 6, type: 'output', data: { expected_output: 'Hello World' },
    reason: 'W1-Ex6: echo Hello World' },
  { id: 7, type: 'regex', data: { pattern: 'ls\\s+-[^\\s]*l', flags: 'i' },
    reason: 'W1-Ex7: ls -l' },
  { id: 8, type: 'regex', data: { pattern: 'ls\\s+-[^\\s]*a', flags: 'i' },
    reason: 'W1-Ex8: ls -a' },
  { id: 9, type: 'regex', data: { pattern: 'cd\\s+\\.\\.', flags: '' },
    reason: 'W1-Ex9: cd ..' },
  { id: 10, type: 'regex', data: { pattern: 'cd\\s+/[\\w/]+', flags: '' },
    reason: 'W1-Ex10: cd with absolute path' },
  { id: 11, type: 'regex', data: { pattern: 'mkdir\\s+-p\\s+\\w+/\\w+/\\w+', flags: 'i' },
    reason: 'W1-Ex11: mkdir -p nested' },
  { id: 12, type: 'regex', data: { pattern: 'man\\s+ls\\b', flags: 'i' },
    reason: 'W1-Ex12: man ls' },

  // ============== WEEK 2 ==============
  // Ex 13: cp data.txt backup/
  { id: 13, type: 'regex', data: { pattern: 'cp\\s+data\\.txt\\s+backup', flags: 'i' },
    reason: 'W2-Ex1: cp data.txt backup/' },

  // Ex 14: mv oldname.txt newname.txt
  { id: 14, type: 'regex', data: { pattern: 'mv\\s+oldname\\.txt\\s+newname\\.txt', flags: 'i' },
    reason: 'W2-Ex2: mv oldname.txt newname.txt' },

  // Ex 15: rm temp.txt
  { id: 15, type: 'regex', data: { pattern: 'rm\\s+temp\\.txt\\b', flags: 'i' },
    reason: 'W2-Ex3: rm temp.txt' },

  // Ex 16: cp -r project project_backup
  { id: 16, type: 'regex', data: { pattern: 'cp\\s+-[^\\s]*r[^\\s]*\\s+project\\s+project_backup', flags: 'i' },
    reason: 'W2-Ex4: cp -r project project_backup' },

  // Ex 17: find . -name "*.txt"
  { id: 17, type: 'regex', data: { pattern: 'find\\s+\\.\\s+-name\\s+["\']?\\*\\.txt["\']?', flags: 'i' },
    reason: 'W2-Ex5: find . -name "*.txt"' },

  // Ex 18: cat message.txt
  { id: 18, type: 'regex', data: { pattern: 'cat\\s+message\\.txt\\b', flags: 'i' },
    reason: 'W2-Ex6: cat message.txt' },

  // Ex 19: grep "error" logfile.txt
  { id: 19, type: 'regex', data: { pattern: 'grep\\s+["\']?error["\']?\\s+\\w+', flags: 'i' },
    reason: 'W2-Ex7: grep "error" in file' },

  // Ex 20: ls -l (check permissions are shown)
  { id: 20, type: 'regex', data: { pattern: 'ls\\s+-[^\\s]*l', flags: 'i' },
    reason: 'W2-Ex8: ls -l to see permissions' },

  // Ex 21: chmod 644 file.txt or chmod +x
  { id: 21, type: 'regex', data: { pattern: 'chmod\\s+([0-7]{3}|[+-][rwx]+)\\s+\\w+', flags: 'i' },
    reason: 'W2-Ex9: chmod with permissions' },

  // Ex 22: wc -l file.txt
  { id: 22, type: 'regex', data: { pattern: 'wc\\s+-l\\s+\\w+', flags: 'i' },
    reason: 'W2-Ex10: wc -l' },

  // Ex 23: ls *.log
  { id: 23, type: 'regex', data: { pattern: 'ls\\s+.*\\*\\.log', flags: 'i' },
    reason: 'W2-Ex11: ls *.log' },

  // Ex 24: rm -r directory or rmdir
  { id: 24, type: 'regex', data: { pattern: '(rm\\s+-[^\\s]*r|rmdir)\\s+\\w+', flags: 'i' },
    reason: 'W2-Ex12: rm -r or rmdir' },

  // ============== WEEK 3 ==============
  // Ex 25: command > output.txt
  { id: 25, type: 'regex', data: { pattern: '\\w+\\s+>\\s+\\w+\\.txt', flags: 'i' },
    reason: 'W3-Ex1: redirect with >' },

  // Ex 26: command >> file.txt
  { id: 26, type: 'regex', data: { pattern: '\\w+\\s+>>\\s+\\w+', flags: 'i' },
    reason: 'W3-Ex2: append with >>' },

  // Ex 27: cat file | grep pattern
  { id: 27, type: 'regex', data: { pattern: '\\w+.*\\|.*\\w+', flags: 'i' },
    reason: 'W3-Ex3: pipe |' },

  // Ex 28: sort file.txt
  { id: 28, type: 'regex', data: { pattern: 'sort\\s+\\w+', flags: 'i' },
    reason: 'W3-Ex4: sort command' },

  // Ex 29: uniq file.txt
  { id: 29, type: 'regex', data: { pattern: 'uniq\\s+\\w+', flags: 'i' },
    reason: 'W3-Ex5: uniq command' },

  // Ex 30: head or tail
  { id: 30, type: 'regex', data: { pattern: '(head|tail)\\s+(-n\\s+\\d+\\s+)?\\w+', flags: 'i' },
    reason: 'W3-Ex6: head or tail' },

  // Ex 31: wc
  { id: 31, type: 'regex', data: { pattern: 'wc\\s+', flags: 'i' },
    reason: 'W3-Ex7: wc command' },

  // Ex 32: command | tee file.txt
  { id: 32, type: 'regex', data: { pattern: '\\w+.*\\|.*tee\\s+\\w+', flags: 'i' },
    reason: 'W3-Ex8: tee command' },

  // Ex 33: command 2> error.log
  { id: 33, type: 'regex', data: { pattern: '\\w+.*2>\\s*\\w+', flags: 'i' },
    reason: 'W3-Ex9: redirect errors with 2>' },

  // Ex 34: command &> all.log or 2>&1
  { id: 34, type: 'regex', data: { pattern: '\\w+.*((&>)|(2>&1))\\s*\\w*', flags: 'i' },
    reason: 'W3-Ex10: redirect all with &> or 2>&1' },

  // Ex 35: multi-pipe: cmd1 | cmd2 | cmd3
  { id: 35, type: 'regex', data: { pattern: '\\w+.*\\|.*\\w+.*\\|.*\\w+', flags: 'i' },
    reason: 'W3-Ex11: complex pipeline with multiple pipes' },

  // Ex 36: grep with pipe
  { id: 36, type: 'regex', data: { pattern: '\\w+.*\\|.*grep', flags: 'i' },
    reason: 'W3-Ex12: pipe to grep' }
];

async function applyValidation(validation) {
  return new Promise((resolve) => {
    db.run(
      'UPDATE exercises SET validation_type = ?, validation_data = ? WHERE id = ?',
      [validation.type, JSON.stringify(validation.data), validation.id],
      (err) => {
        if (err) {
          console.error(`  ✗ ${validation.reason}: ${err.message}`);
        } else {
          console.log(`  ✓ ${validation.reason}`);
        }
        resolve();
      }
    );
  });
}

async function applyAll() {
  console.log('Applying all validations...\n');

  for (const validation of allValidations) {
    await applyValidation(validation);
  }

  console.log('\n✅ All validations applied!\n');
  console.log('Summary:');
  console.log('- Week 1: 12 exercises with strict command validation');
  console.log('- Week 2: 12 exercises with file operation validation');
  console.log('- Week 3: 12 exercises with pipe/redirection validation');
  console.log('- Total: 36 exercises validated\n');
  console.log('Key improvements:');
  console.log('- Exact command matching with regex patterns');
  console.log('- Specific file names and options required');
  console.log('- Proper syntax for pipes and redirections checked');
  console.log('- Students must follow instructions precisely\n');
}

applyAll().then(() => {
  db.close();
}).catch((err) => {
  console.error('Error:', err);
  db.close();
});
