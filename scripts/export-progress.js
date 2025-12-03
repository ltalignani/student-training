#!/usr/bin/env node

/**
 * Script d'export de la progression des étudiants
 * Génère un rapport CSV et JSON pour suivi à distance
 */

const Database = require('../database/db');
const fs = require('fs');
const path = require('path');

const db = new Database();

async function exportProgress() {
  console.log('📊 Export de la progression des étudiants...\n');

  await db.initialize();

  // Récupérer tous les étudiants
  const students = await db.getAllStudents();

  if (students.length === 0) {
    console.log('Aucun étudiant trouvé dans la base de données.');
    process.exit(0);
  }

  console.log(`✓ ${students.length} étudiant(s) trouvé(s)\n`);

  // Créer le répertoire d'export
  const exportDir = path.join(__dirname, '../exports');
  if (!fs.existsSync(exportDir)) {
    fs.mkdirSync(exportDir, { recursive: true });
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0];

  // Export détaillé pour chaque étudiant
  const detailedProgress = [];

  for (const student of students) {
    const progress = await db.getUserProgress(student.id);
    const weekDetails = await Promise.all(
      [1, 2, 3, 4, 5, 6, 7, 8].map(week => db.getWeekProgress(student.id, week))
    );

    detailedProgress.push({
      student: {
        id: student.id,
        username: student.username,
        email: student.email,
        created_at: student.created_at
      },
      summary: {
        total_exercises_completed: student.exercises_completed || 0,
        total_points: student.total_points || 0,
        completion_percentage: Math.round((student.exercises_completed / 96) * 100) || 0
      },
      weeks: progress.map((week, index) => ({
        week_number: week.week_number,
        week_title: week.week_title,
        total_exercises: week.total_exercises,
        completed_exercises: week.completed_exercises || 0,
        total_points: week.total_points || 0,
        points_earned: week.points_earned || 0,
        completion_percentage: week.total_exercises > 0
          ? Math.round((week.completed_exercises / week.total_exercises) * 100)
          : 0,
        exercises: weekDetails[index].map(ex => ({
          exercise_number: ex.exercise_number,
          title: ex.title,
          completed: ex.completed === 1,
          attempts: ex.attempts || 0,
          first_completed_at: ex.first_completed_at,
          last_attempt_at: ex.last_attempt_at
        }))
      }))
    });
  }

  // Export JSON détaillé
  const jsonFile = path.join(exportDir, `progress_${timestamp}.json`);
  fs.writeFileSync(jsonFile, JSON.stringify(detailedProgress, null, 2));
  console.log(`✓ Export JSON: ${jsonFile}`);

  // Export CSV résumé
  const csvFile = path.join(exportDir, `progress_summary_${timestamp}.csv`);
  let csvContent = 'Utilisateur,Email,Exercices Complétés,Total Exercices,Pourcentage,Points,Date Inscription\n';

  for (const data of detailedProgress) {
    csvContent += `"${data.student.username}","${data.student.email}",${data.summary.total_exercises_completed},96,${data.summary.completion_percentage}%,${data.summary.total_points},"${data.student.created_at}"\n`;
  }

  fs.writeFileSync(csvFile, csvContent);
  console.log(`✓ Export CSV résumé: ${csvFile}`);

  // Export CSV détaillé par semaine
  const csvDetailedFile = path.join(exportDir, `progress_detailed_${timestamp}.csv`);
  let csvDetailed = 'Utilisateur,Semaine,Titre Semaine,Exercices Complétés,Total Exercices,Pourcentage,Points Gagnés,Points Totaux\n';

  for (const data of detailedProgress) {
    for (const week of data.weeks) {
      csvDetailed += `"${data.student.username}",${week.week_number},"${week.week_title}",${week.completed_exercises},${week.total_exercises},${week.completion_percentage}%,${week.points_earned},${week.total_points}\n`;
    }
  }

  fs.writeFileSync(csvDetailedFile, csvDetailed);
  console.log(`✓ Export CSV détaillé: ${csvDetailedFile}`);

  // Créer un rapport HTML
  const htmlFile = path.join(exportDir, `rapport_${timestamp}.html`);
  const htmlContent = generateHTMLReport(detailedProgress, timestamp);
  fs.writeFileSync(htmlFile, htmlContent);
  console.log(`✓ Rapport HTML: ${htmlFile}`);

  console.log(`\n✅ Export terminé! ${detailedProgress.length} étudiant(s) exporté(s)`);
  console.log(`\n📁 Fichiers créés dans: ${exportDir}`);

  process.exit(0);
}

function generateHTMLReport(data, timestamp) {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Rapport de Progression - ${timestamp}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; }
        h1 { color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px; }
        h2 { color: #34495e; margin-top: 30px; }
        .summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 20px 0; }
        .stat-card { background: #ecf0f1; padding: 20px; border-radius: 8px; text-align: center; }
        .stat-card h3 { margin: 0; color: #7f8c8d; font-size: 14px; }
        .stat-card .value { font-size: 32px; font-weight: bold; color: #2c3e50; margin: 10px 0; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background: #34495e; color: white; }
        tr:hover { background: #f8f9fa; }
        .progress-bar { height: 20px; background: #ecf0f1; border-radius: 10px; overflow: hidden; }
        .progress-fill { height: 100%; background: linear-gradient(90deg, #3498db, #2ecc71); display: flex; align-items: center; justify-content: center; color: white; font-size: 12px; font-weight: bold; }
        .student-section { margin-top: 40px; padding: 20px; background: #f8f9fa; border-radius: 8px; }
        .week-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 15px; margin-top: 15px; }
        .week-card { background: white; padding: 15px; border-radius: 6px; border-left: 4px solid #3498db; }
        .completed { color: #2ecc71; font-weight: bold; }
        .pending { color: #e74c3c; }
        @media print { body { background: white; } .container { box-shadow: none; } }
    </style>
</head>
<body>
    <div class="container">
        <h1>📊 Rapport de Progression - Formation Bash & SLURM</h1>
        <p><strong>Date du rapport:</strong> ${new Date(timestamp).toLocaleDateString('fr-FR')}</p>

        <h2>📈 Statistiques Globales</h2>
        <div class="summary">
            <div class="stat-card">
                <h3>Total Étudiants</h3>
                <div class="value">${data.length}</div>
            </div>
            <div class="stat-card">
                <h3>Taux de Complétion Moyen</h3>
                <div class="value">${Math.round(data.reduce((sum, s) => sum + s.summary.completion_percentage, 0) / data.length)}%</div>
            </div>
            <div class="stat-card">
                <h3>Total Exercices Complétés</h3>
                <div class="value">${data.reduce((sum, s) => sum + s.summary.total_exercises_completed, 0)}</div>
            </div>
            <div class="stat-card">
                <h3>Points Moyens</h3>
                <div class="value">${Math.round(data.reduce((sum, s) => sum + s.summary.total_points, 0) / data.length)}</div>
            </div>
        </div>

        <h2>👥 Vue d'ensemble des Étudiants</h2>
        <table>
            <thead>
                <tr>
                    <th>Utilisateur</th>
                    <th>Email</th>
                    <th>Progression</th>
                    <th>Exercices</th>
                    <th>Points</th>
                </tr>
            </thead>
            <tbody>
                ${data.map(student => `
                <tr>
                    <td><strong>${student.student.username}</strong></td>
                    <td>${student.student.email}</td>
                    <td>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${student.summary.completion_percentage}%">
                                ${student.summary.completion_percentage}%
                            </div>
                        </div>
                    </td>
                    <td>${student.summary.total_exercises_completed} / 96</td>
                    <td>${student.summary.total_points} / 1470</td>
                </tr>
                `).join('')}
            </tbody>
        </table>

        ${data.map(student => `
        <div class="student-section">
            <h2>🎓 ${student.student.username} - Progression Détaillée</h2>
            <p><strong>Email:</strong> ${student.student.email} | <strong>Inscription:</strong> ${new Date(student.student.created_at).toLocaleDateString('fr-FR')}</p>

            <div class="week-grid">
                ${student.weeks.map(week => `
                <div class="week-card">
                    <h4>Semaine ${week.week_number}</h4>
                    <p style="color: #7f8c8d; font-size: 14px;">${week.week_title}</p>
                    <div class="progress-bar" style="height: 15px; margin: 10px 0;">
                        <div class="progress-fill" style="width: ${week.completion_percentage}%">
                            ${week.completion_percentage}%
                        </div>
                    </div>
                    <p style="font-size: 14px; margin: 5px 0;">
                        <span class="${week.completed_exercises > 0 ? 'completed' : 'pending'}">
                            ${week.completed_exercises} / ${week.total_exercises} exercices
                        </span><br>
                        ${week.points_earned} / ${week.total_points} points
                    </p>
                </div>
                `).join('')}
            </div>
        </div>
        `).join('')}

        <hr style="margin: 40px 0;">
        <p style="text-align: center; color: #7f8c8d;">
            Rapport généré automatiquement par le système de formation Bash & SLURM<br>
            Pour plus de détails, consultez les fichiers JSON et CSV exportés
        </p>
    </div>
</body>
</html>`;
}

exportProgress().catch(err => {
  console.error('❌ Erreur lors de l\'export:', err);
  process.exit(1);
});
