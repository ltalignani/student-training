const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database', 'training.db');
const db = new sqlite3.Database(dbPath);

console.log('Starting migration to English as base language...\n');

db.serialize(() => {
  // Step 1: Update weeks table - replace French with English
  console.log('Step 1: Migrating weeks table...');

  db.run(`
    UPDATE weeks
    SET
      title = COALESCE(title_en, title),
      description = COALESCE(description_en, description),
      content = COALESCE(content_en, content)
    WHERE 1=1
  `, (err) => {
    if (err) {
      console.error('Error updating weeks:', err);
      return;
    }
    console.log('✓ Weeks updated with English content');

    // Check results
    db.all('SELECT week_number, title FROM weeks', (err, rows) => {
      if (err) {
        console.error('Error checking weeks:', err);
        return;
      }
      console.log('\nWeeks after migration:');
      rows.forEach(row => {
        console.log(`  Week ${row.week_number}: ${row.title}`);
      });
    });
  });

  // Step 2: Update exercises table - replace French with English
  console.log('\nStep 2: Migrating exercises table...');

  db.run(`
    UPDATE exercises
    SET
      title = COALESCE(title_en, title),
      description = COALESCE(description_en, description),
      instructions = COALESCE(instructions_en, instructions),
      hints = COALESCE(hints_en, hints)
    WHERE 1=1
  `, (err) => {
    if (err) {
      console.error('Error updating exercises:', err);
      return;
    }
    console.log('✓ Exercises updated with English content');

    // Check results
    db.get('SELECT COUNT(*) as count FROM exercises', (err, row) => {
      if (err) {
        console.error('Error counting exercises:', err);
        return;
      }
      console.log(`✓ ${row.count} exercises migrated`);
    });
  });

  // Step 3: Drop the _en columns from weeks table
  console.log('\nStep 3: Removing _en columns from weeks table...');

  db.run(`
    CREATE TABLE weeks_new (
      week_number INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      content TEXT,
      is_active BOOLEAN DEFAULT 1
    )
  `, (err) => {
    if (err) {
      console.error('Error creating new weeks table:', err);
      return;
    }

    db.run(`
      INSERT INTO weeks_new (week_number, title, description, content, is_active)
      SELECT week_number, title, description, content, is_active
      FROM weeks
    `, (err) => {
      if (err) {
        console.error('Error copying weeks data:', err);
        return;
      }

      db.run('DROP TABLE weeks', (err) => {
        if (err) {
          console.error('Error dropping old weeks table:', err);
          return;
        }

        db.run('ALTER TABLE weeks_new RENAME TO weeks', (err) => {
          if (err) {
            console.error('Error renaming weeks table:', err);
            return;
          }
          console.log('✓ Weeks table schema updated');
        });
      });
    });
  });

  // Step 4: Drop the _en columns from exercises table
  console.log('\nStep 4: Removing _en columns from exercises table...');

  db.run(`
    CREATE TABLE exercises_new (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      week_number INTEGER NOT NULL,
      exercise_number INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      instructions TEXT NOT NULL,
      hints TEXT,
      validation_type TEXT NOT NULL,
      validation_data TEXT,
      expected_output TEXT,
      points INTEGER DEFAULT 10,
      difficulty TEXT DEFAULT 'medium',
      FOREIGN KEY (week_number) REFERENCES weeks(week_number)
    )
  `, (err) => {
    if (err) {
      console.error('Error creating new exercises table:', err);
      return;
    }

    db.run(`
      INSERT INTO exercises_new (
        id, week_number, exercise_number, title, description,
        instructions, hints, validation_type, validation_data,
        expected_output, points, difficulty
      )
      SELECT
        id, week_number, exercise_number, title, description,
        instructions, hints, validation_type, validation_data,
        expected_output, points, difficulty
      FROM exercises
    `, (err) => {
      if (err) {
        console.error('Error copying exercises data:', err);
        return;
      }

      db.run('DROP TABLE exercises', (err) => {
        if (err) {
          console.error('Error dropping old exercises table:', err);
          return;
        }

        db.run('ALTER TABLE exercises_new RENAME TO exercises', (err) => {
          if (err) {
            console.error('Error renaming exercises table:', err);
            return;
          }
          console.log('✓ Exercises table schema updated');

          // Final summary
          console.log('\n' + '='.repeat(50));
          console.log('Migration completed successfully!');
          console.log('='.repeat(50));
          console.log('\nSummary:');
          console.log('- All French content replaced with English');
          console.log('- _en columns removed from schema');
          console.log('- Database now uses English as base language');
          console.log('\nYou can now restart the application.');

          db.close();
        });
      });
    });
  });
});
