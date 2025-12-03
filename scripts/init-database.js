const Database = require('../database/db');

async function initDatabase() {
  console.log('🗄️  Initializing database...');

  const db = new Database();

  try {
    await db.initialize();
    console.log('✓ Database initialized successfully');
    console.log('');
    console.log('Database location: database/training.db');
    console.log('');
    console.log('Next steps:');
    console.log('1. Run: node scripts/seed-exercises.js');
    console.log('2. Run: node scripts/seed-advanced-exercises.js');
    console.log('3. Start server: npm start');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    process.exit(1);
  }
}

initDatabase();
