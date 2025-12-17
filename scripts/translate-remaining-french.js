require('dotenv').config();
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const Anthropic = require('@anthropic-ai/sdk');

const dbPath = path.join(__dirname, '../database/training.db');
const db = new sqlite3.Database(dbPath);

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

function runQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

function getAllRows(sql) {
  return new Promise((resolve, reject) => {
    db.all(sql, [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

// French detection in text
function hasFrench(text) {
  if (!text) return false;

  const frenchPatterns = [
    /\b(le|la|les|un|une|des|du|de|pour|avec|dans|sur|vous|votre|son|leur)\b/i,
    /\b(créer|afficher|lister|aller|répertoire|fichier|commande)\b/i,
    /\b(tous|toutes|plusieurs|actuel|vide|nommé|exécutable)\b/i,
    /[éèêëàâäùûüôöîïç]/i,
  ];

  return frenchPatterns.some(pattern => pattern.test(text));
}

async function translateWithClaude(text, context = '') {
  const message = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 2048,
    messages: [{
      role: 'user',
      content: `You are a professional translator specializing in technical documentation. Translate the following text from French to English for a Bash/Linux training course.

${context}

Text to translate:
${text}

IMPORTANT RULES:
- Translate ONLY French text to English
- Keep command names unchanged (pwd, ls, cd, mkdir, grep, etc.)
- Keep file paths and directory names unchanged
- Keep code examples and HTML tags unchanged
- Keep technical terms accurate (e.g., "répertoire" → "directory", "fichier" → "file")
- If text is already in English, return it unchanged
- Provide ONLY the translation, no explanations or notes

Translation:`
    }]
  });

  return message.content[0].text.trim();
}

async function translateWeeks() {
  console.log('🌍 Translating weeks...\n');

  const weeks = await getAllRows('SELECT * FROM weeks ORDER BY week_number');
  let translated = 0;

  for (const week of weeks) {
    let needsUpdate = false;
    const updates = {};

    // Check and translate title
    if (hasFrench(week.title)) {
      updates.title = await translateWithClaude(
        week.title,
        'Context: This is a week title for a Bash/SLURM training course.'
      );
      needsUpdate = true;
      console.log(`Week ${week.week_number} title: "${week.title}" → "${updates.title}"`);
    }

    // Check and translate description
    if (week.description && hasFrench(week.description)) {
      updates.description = await translateWithClaude(
        week.description,
        'Context: This is a week description for a Bash/SLURM training course.'
      );
      needsUpdate = true;
    }

    // Check and translate content
    if (week.content && hasFrench(week.content)) {
      updates.content = await translateWithClaude(
        week.content,
        'Context: This is detailed learning content for a Bash/SLURM training week.'
      );
      needsUpdate = true;
    }

    if (needsUpdate) {
      const fieldsToUpdate = [];
      const values = [];

      if (updates.title) {
        fieldsToUpdate.push('title = ?');
        values.push(updates.title);
      }
      if (updates.description) {
        fieldsToUpdate.push('description = ?');
        values.push(updates.description);
      }
      if (updates.content) {
        fieldsToUpdate.push('content = ?');
        values.push(updates.content);
      }

      values.push(week.week_number);

      await runQuery(
        `UPDATE weeks SET ${fieldsToUpdate.join(', ')} WHERE week_number = ?`,
        values
      );

      console.log(`✅ Week ${week.week_number} updated`);
      translated++;

      // Rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  console.log(`\n✅ ${translated} weeks translated\n`);
}

async function translateExercises() {
  console.log('🌍 Translating exercises...\n');

  const exercises = await getAllRows('SELECT * FROM exercises ORDER BY week_number, exercise_number');
  let translated = 0;

  for (const exercise of exercises) {
    let needsUpdate = false;
    const updates = {};

    // Check and translate title
    if (hasFrench(exercise.title)) {
      updates.title = await translateWithClaude(
        exercise.title,
        'Context: This is an exercise title for a Bash command.'
      );
      needsUpdate = true;
    }

    // Check and translate description
    if (hasFrench(exercise.description)) {
      updates.description = await translateWithClaude(
        exercise.description,
        'Context: This is a brief description for a Bash exercise.'
      );
      needsUpdate = true;
    }

    // Check and translate instructions
    if (hasFrench(exercise.instructions)) {
      updates.instructions = await translateWithClaude(
        exercise.instructions,
        'Context: These are detailed instructions for a Bash exercise.'
      );
      needsUpdate = true;
    }

    // Check and translate hints
    if (exercise.hints && hasFrench(exercise.hints)) {
      updates.hints = await translateWithClaude(
        exercise.hints,
        'Context: This is a hint to help students complete a Bash exercise.'
      );
      needsUpdate = true;
    }

    if (needsUpdate) {
      const fieldsToUpdate = [];
      const values = [];

      if (updates.title) {
        fieldsToUpdate.push('title = ?');
        values.push(updates.title);
      }
      if (updates.description) {
        fieldsToUpdate.push('description = ?');
        values.push(updates.description);
      }
      if (updates.instructions) {
        fieldsToUpdate.push('instructions = ?');
        values.push(updates.instructions);
      }
      if (updates.hints) {
        fieldsToUpdate.push('hints = ?');
        values.push(updates.hints);
      }

      values.push(exercise.id);

      await runQuery(
        `UPDATE exercises SET ${fieldsToUpdate.join(', ')} WHERE id = ?`,
        values
      );

      console.log(`✅ Week ${exercise.week_number}, Ex ${exercise.exercise_number}: ${updates.title || exercise.title}`);
      translated++;

      // Rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  console.log(`\n✅ ${translated} exercises translated\n`);
}

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.log('❌ ANTHROPIC_API_KEY not found!');
    console.log('\nPlease set your API key in the .env file');
    console.log('or export it: export ANTHROPIC_API_KEY="your-key"\n');
    process.exit(1);
  }

  console.log('=' .repeat(60));
  console.log('Starting translation of remaining French content');
  console.log('=' .repeat(60) + '\n');

  try {
    await translateWeeks();
    await translateExercises();

    console.log('\n' + '='.repeat(60));
    console.log('✅ All translations completed!');
    console.log('='.repeat(60) + '\n');

  } catch (error) {
    console.error('\n❌ Translation error:', error);
    process.exit(1);
  } finally {
    db.close();
  }
}

main();
