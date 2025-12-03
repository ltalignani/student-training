#!/usr/bin/env node

/**
 * Script de test des validations
 * Teste les différents types de validation avec des exemples
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const Database = require('../database/db');

console.log('🧪 Test des Validations\n');
console.log('================================================\n');

// Cas de test
const testCases = [
  // Test command validation
  {
    title: 'Ex 1-1: Où suis-je?',
    type: 'command',
    data: { expected_command: 'pwd', alternatives: ['pwd '] },
    tests: [
      { answer: 'pwd', output: '/home/user', expected: true },
      { answer: 'pwd ', output: '/home/user', expected: true },
      { answer: 'ls', output: 'file.txt', expected: false },
      { answer: 'pwd -P', output: '/home/user', expected: false }
    ]
  },

  // Test command_regex validation
  {
    title: 'Ex 1-13: Afficher le chemin physique',
    type: 'command_regex',
    data: { pattern: 'pwd\\s+-P', flags: 'i' },
    tests: [
      { answer: 'pwd -P', output: '/home/user', expected: true },
      { answer: 'pwd  -P', output: '/home/user', expected: true },
      { answer: 'PWD -P', output: '/home/user', expected: true },
      { answer: 'pwd', output: '/home/user', expected: false },
      { answer: 'pwd -L', output: '/home/user', expected: false }
    ]
  },

  // Test output validation
  {
    title: 'Ex 1-18: Echo avec guillemets',
    type: 'output',
    data: { expected_output: 'Bonjour Bash' },
    tests: [
      { answer: 'echo "Bonjour Bash"', output: 'Bonjour Bash', expected: true },
      { answer: 'echo Bonjour Bash', output: 'Bonjour Bash', expected: true },
      { answer: 'echo "Bonjour Bash"', output: 'Bonjour Bash\n', expected: true },
      { answer: 'echo "Hello"', output: 'Hello', expected: false },
      { answer: 'echo "Bonjour"', output: 'Bonjour', expected: false }
    ]
  },

  // Test regex validation (output)
  {
    title: 'Test regex output',
    type: 'regex',
    data: { pattern: 'drwx.*root', flags: 'i' },
    tests: [
      { answer: 'ls -l', output: 'drwxr-xr-x 2 root root', expected: true },
      { answer: 'ls -l', output: 'DRWX------- 2 ROOT root', expected: true },
      { answer: 'ls -l', output: '-rw-r--r-- 1 user user', expected: false },
      { answer: 'ls -l', output: 'drwxr-xr-x 2 user user', expected: false }
    ]
  },

  // Test ls options
  {
    title: 'Ex 1-14: Lister en une colonne',
    type: 'command_regex',
    data: { pattern: 'ls\\s+-1', flags: 'i' },
    tests: [
      { answer: 'ls -1', output: 'file1\nfile2\n', expected: true },
      { answer: 'ls  -1', output: 'file1\nfile2\n', expected: true },
      { answer: 'LS -1', output: 'file1\nfile2\n', expected: true },
      { answer: 'ls -l', output: 'total 0', expected: false },
      { answer: 'ls', output: 'file1 file2', expected: false }
    ]
  }
];

async function runTests() {
  const db = new Database();

  let totalTests = 0;
  let passedTests = 0;
  let failedTests = 0;

  for (const testCase of testCases) {
    console.log(`\n📝 ${testCase.title}`);
    console.log(`   Type: ${testCase.type}`);
    console.log(`   Data: ${JSON.stringify(testCase.data)}\n`);

    const exercise = {
      validation_type: testCase.type,
      validation_data: JSON.stringify(testCase.data)
    };

    for (let i = 0; i < testCase.tests.length; i++) {
      const test = testCase.tests[i];
      totalTests++;

      try {
        const result = await db.validateExercise(exercise, test.answer, test.output);

        if (result === test.expected) {
          passedTests++;
          console.log(`   ✅ Test ${i+1}: PASS`);
        } else {
          failedTests++;
          console.log(`   ❌ Test ${i+1}: FAIL`);
          console.log(`      Answer: "${test.answer}"`);
          console.log(`      Output: "${test.output}"`);
          console.log(`      Expected: ${test.expected}, Got: ${result}`);
        }
      } catch (error) {
        failedTests++;
        console.log(`   ❌ Test ${i+1}: ERROR - ${error.message}`);
      }
    }
  }

  console.log('\n================================================');
  console.log(`\n📊 Résultats:`);
  console.log(`   Total:  ${totalTests} tests`);
  console.log(`   ✅ Pass:  ${passedTests}`);
  console.log(`   ❌ Fail:  ${failedTests}`);
  console.log(`   📈 Taux:  ${Math.round(passedTests/totalTests*100)}%\n`);

  if (failedTests === 0) {
    console.log('🎉 Tous les tests sont passés avec succès !\n');
  } else {
    console.log('⚠️  Certains tests ont échoué. Vérifiez les logs ci-dessus.\n');
  }

  process.exit(failedTests > 0 ? 1 : 0);
}

runTests().catch(err => {
  console.error('Erreur:', err);
  process.exit(1);
});
