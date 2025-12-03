# Guide de Suivi à Distance pour Instructeur

## 🌍 Contexte : Étudiante au Zimbabwe

Ce guide explique comment suivre la progression d'une étudiante qui utilise le système depuis le Zimbabwe, alors que vous êtes ailleurs.

## 🎯 Solutions de Suivi

### Solution 1: Dashboard Web Admin (Temps Réel)

**Avantages:** Consultation en temps réel, interface graphique
**Inconvénient:** Nécessite connexion au serveur

#### Configuration

1. **Créer votre compte admin:**

**Option 1 : Via LDAP (Recommandé pour Synology NAS)** ✅

Si l'authentification LDAP est activée (voir [LDAP_AUTHENTICATION.md](LDAP_AUTHENTICATION.md)) :

1. Assurez-vous que votre compte utilisateur existe dans le serveur LDAP du NAS Synology
2. Ajoutez votre compte au groupe LDAP `instructors` :
   - **Synology** → **Panneau de configuration** → **Utilisateur** → **Groupe**
   - Sélectionner le groupe `instructors` (créer si nécessaire)
   - Ajouter votre utilisateur au groupe
3. Connectez-vous à l'application avec vos identifiants LDAP
4. Le rôle admin sera automatiquement attribué

**Option 2 : Via Container Manager Console (GUI)**

Si vous utilisez Synology Container Manager et que LDAP n'est pas activé :

1. Créez d'abord un compte utilisateur normal via l'interface web
2. Dans **Container Manager** :
   - Sélectionner le conteneur `bash-slurm-training`
   - Cliquer sur **Détails** → Onglet **Terminal**
   - Cliquer sur **Créer** pour ouvrir un shell
   - Exécuter les commandes suivantes :
   ```bash
   sqlite3 /app/database/training.db
   UPDATE users SET role = 'admin' WHERE username = 'votre_username';
   .quit
   ```
3. Déconnectez-vous et reconnectez-vous

**Option 3 : Via SSH (si accès SSH disponible)**

Si vous avez un accès SSH au NAS :

```bash
# Se connecter au NAS
ssh admin@votre-nas.local

# Accéder au conteneur
docker exec -it bash-slurm-training sqlite3 /app/database/training.db

# Dans sqlite3
UPDATE users SET role = 'admin' WHERE username = 'votre_username';
.quit
```

2. **Accéder au dashboard:**
   - URL: `https://votre-nas.quickconnect.to/training/admin.html`
   - Se connecter avec votre compte admin
   - Voir en temps réel:
     * Tous les étudiants
     * Exercices complétés
     * Points gagnés
     * Tentatives

#### Capture d'écran du Dashboard

Le dashboard vous montre:
- **Vue d'ensemble:** Total étudiants, taux de complétion, statistiques
- **Liste étudiants:** Tableau avec progression de chaque étudiant
- **Détails individuels:** Cliquer sur un étudiant pour voir sa progression par semaine

### Solution 2: Exports Automatiques (Recommandé)

**Avantages:** Pas besoin d'être connecté, rapports détaillés
**Inconvénient:** Nécessite configuration initiale

#### Étape 1: Activer l'export automatique

Sur le Synology NAS:

```bash
# Se connecter en SSH
ssh admin@votre-nas.local

# Créer un script d'export quotidien
cat > /volume1/docker/bash-training/export-daily.sh << 'EOF'
#!/bin/bash
DATE=$(date +%Y-%m-%d)
EXPORT_DIR="/volume1/homes/admin/training-reports/$DATE"

# Créer le répertoire
mkdir -p "$EXPORT_DIR"

# Exécuter l'export
docker exec bash-slurm-training node scripts/export-progress.js

# Copier les exports
docker cp bash-slurm-training:/app/exports/. "$EXPORT_DIR/"

echo "Export terminé: $EXPORT_DIR"
EOF

chmod +x /volume1/docker/bash-training/export-daily.sh
```

#### Étape 2: Planifier l'export

Dans **Panneau de configuration** → **Planificateur de tâches**:

1. **Créer** → **Tâche planifiée** → **Script défini par l'utilisateur**
2. **Général:**
   - Nom: Export Progression Quotidien
   - Utilisateur: root
3. **Planification:**
   - Tous les jours à 23:00
4. **Paramètres de la tâche:**
   - Script: `/volume1/docker/bash-training/export-daily.sh`
5. **Enregistrer**

#### Étape 3: Accéder aux rapports

Les rapports sont générés dans:
```
/volume1/homes/admin/training-reports/
  ├── 2024-11-29/
  │   ├── progress_2024-11-29.json
  │   ├── progress_summary_2024-11-29.csv
  │   ├── progress_detailed_2024-11-29.csv
  │   └── rapport_2024-11-29.html
  ├── 2024-11-30/
  │   └── ...
```

Vous pouvez:
- **Consulter en ligne:** Via File Station Synology
- **Télécharger:** FTP, SFTP, ou partage Windows
- **Synchroniser:** Synology Drive, Cloud Sync

### Solution 3: Notifications Email Automatiques

**Avantages:** Reçoit les rapports sans action
**Inconvénient:** Nécessite configuration email sur NAS

#### Configuration

```bash
# Script d'envoi hebdomadaire
cat > /volume1/docker/bash-training/weekly-report.sh << 'EOF'
#!/bin/bash

# Export
docker exec bash-slurm-training node scripts/export-progress.js

# Récupérer le dernier rapport HTML
REPORT=$(docker exec bash-slurm-training ls -t /app/exports/rapport_*.html | head -1)

# Copier localement
docker cp bash-slurm-training:$REPORT /tmp/rapport.html

# Envoyer par email (nécessite configuration SMTP sur NAS)
# Méthode 1: Via synomailutil (si configuré)
/usr/bin/synomailutil --send \
    --to "votre.email@example.com" \
    --subject "Rapport Hebdomadaire - Formation Bash Zimbabwe" \
    --attach "/tmp/rapport.html"

# Méthode 2: Via mail command (alternative)
# echo "Voir rapport en pièce jointe" | mail -s "Rapport Formation" \
#     -a "/tmp/rapport.html" votre.email@example.com
EOF

chmod +x /volume1/docker/bash-training/weekly-report.sh
```

Planifier tous les **lundis à 9h00**.

### Solution 4: Export Manuel à la Demande

Quand vous voulez consulter la progression:

```bash
# Méthode 1: Via Docker
docker exec bash-slurm-training npm run export
docker cp bash-slurm-training:/app/exports ./progression-actuelle/

# Méthode 2: Via SSH sur le NAS
ssh admin@votre-nas.local
cd /volume1/docker/bash-training
docker exec bash-slurm-training node scripts/export-progress.js
```

Les fichiers sont dans `/app/exports/` dans le conteneur.

## 📊 Types de Rapports

### 1. Rapport HTML (rapport_YYYY-MM-DD.html)

**Usage:** Consultation visuelle rapide
**Contient:**
- Statistiques globales
- Vue d'ensemble tous étudiants
- Progression détaillée par semaine
- Graphiques de progression

**Comment l'ouvrir:**
- Télécharger depuis le NAS
- Ouvrir dans n'importe quel navigateur
- Imprimable pour archives

### 2. CSV Résumé (progress_summary_YYYY-MM-DD.csv)

**Usage:** Import dans Excel/Google Sheets
**Colonnes:**
```
Utilisateur, Email, Exercices Complétés, Total Exercices, Pourcentage, Points, Date Inscription
```

**Exemple:**
```csv
student1,email@example.com,45,96,47%,650,2024-11-20
```

### 3. CSV Détaillé (progress_detailed_YYYY-MM-DD.csv)

**Usage:** Analyse approfondie par semaine
**Colonnes:**
```
Utilisateur, Semaine, Titre Semaine, Exercices Complétés, Total Exercices, Pourcentage, Points Gagnés, Points Totaux
```

**Exemple:**
```csv
student1,1,"Intro Bash",12,12,100%,145,145
student1,2,"Fichiers",8,12,67%,140,205
```

### 4. JSON Complet (progress_YYYY-MM-DD.json)

**Usage:** Traitement programmatique, backup
**Structure:**
```json
[
  {
    "student": {
      "id": 1,
      "username": "student1",
      "email": "email@example.com"
    },
    "summary": {
      "total_exercises_completed": 45,
      "total_points": 650,
      "completion_percentage": 47
    },
    "weeks": [...]
  }
]
```

## 📈 Métriques à Surveiller

### Indicateurs Clés

1. **Taux de complétion global**
   - Idéal: Progression régulière semaine par semaine
   - Alert: Stagnation sur une semaine

2. **Nombre de tentatives par exercice**
   - Normal: 1-3 tentatives
   - Alert: >5 tentatives = difficulté

3. **Temps entre tentatives**
   - Indicateur d'engagement
   - Visible dans `last_attempt_at`

4. **Points par semaine**
   - Comparer aux points totaux possibles
   - Identifier les semaines difficiles

### Requêtes SQL Utiles

Pour analyser directement la base de données:

```bash
# Accéder à la BDD
docker exec -it bash-slurm-training sqlite3 /app/database/training.db
```

```sql
-- Progression globale de l'étudiante
SELECT
    u.username,
    COUNT(CASE WHEN up.completed = 1 THEN 1 END) as completed,
    COUNT(e.id) as total,
    ROUND(COUNT(CASE WHEN up.completed = 1 THEN 1 END) * 100.0 / COUNT(e.id), 2) as percentage
FROM users u
CROSS JOIN exercises e
LEFT JOIN user_progress up ON u.id = up.user_id AND e.id = up.exercise_id
WHERE u.role = 'student'
GROUP BY u.username;

-- Exercices difficiles (beaucoup de tentatives)
SELECT
    e.title,
    COUNT(*) as attempts
FROM attempt_history ah
JOIN exercises e ON ah.exercise_id = e.id
WHERE ah.user_id = 1
GROUP BY e.id
HAVING attempts > 3
ORDER BY attempts DESC;

-- Progression par semaine
SELECT
    w.week_number,
    w.title,
    COUNT(CASE WHEN up.completed = 1 THEN 1 END) as completed,
    COUNT(e.id) as total
FROM weeks w
JOIN exercises e ON w.week_number = e.week_number
LEFT JOIN user_progress up ON e.id = up.exercise_id AND up.user_id = 1
GROUP BY w.week_number
ORDER BY w.week_number;
```

## 🔔 Alertes et Notifications

### Scénarios à Surveiller

1. **Inactivité prolongée (>7 jours)**
   - Vérifier: `last_attempt_at`
   - Action: Contacter l'étudiante

2. **Blocage sur un exercice**
   - Vérifier: Nombreuses tentatives sans succès
   - Action: Proposer de l'aide

3. **Progression rapide anormale**
   - Vérifier: Plusieurs exercices complétés en quelques minutes
   - Action: Vérifier la qualité des réponses

### Script de Monitoring

```bash
#!/bin/bash
# monitor-student.sh

# Récupérer les stats
STATS=$(docker exec bash-slurm-training sqlite3 /app/database/training.db \
  "SELECT username,
          (SELECT MAX(last_attempt_at) FROM user_progress WHERE user_id = users.id) as last_activity
   FROM users WHERE role = 'student'")

echo "$STATS" | while read line; do
    # Analyser et envoyer alertes si nécessaire
    echo "Étudiant: $line"
done
```

## 💬 Communication avec l'Étudiante

### Canaux Recommandés

1. **Email**
   - Rapports hebdomadaires automatiques
   - Questions/réponses

2. **WhatsApp/Telegram**
   - Support rapide
   - Motivation

3. **Visio hebdomadaire** (optionnel)
   - Revue de la semaine
   - Questions en direct

### Template Email Hebdomadaire

```
Objet: Votre progression - Semaine X

Bonjour [Nom],

Voici votre progression cette semaine:

✅ Exercices complétés: X/12
📊 Points gagnés: X/YYY
🎯 Taux de complétion global: XX%

Points forts:
- [Semaine bien réussie]

À améliorer:
- [Exercices à refaire]

Prochaine semaine:
- Semaine X: [Thème]

Bon courage!

[Rapport détaillé en pièce jointe]
```

## 🎯 Workflow Hebdomadaire Recommandé

### Pour l'Instructeur (Vous)

**Lundi matin:**
1. Recevoir le rapport automatique du weekend
2. Consulter la progression
3. Identifier les difficultés

**Lundi après-midi:**
4. Envoyer feedback personnalisé
5. Proposer aide si blocage

**Vendredi:**
6. Vérifier progression de la semaine
7. Encourager à finir les exercices en cours

### Pour l'Étudiante

**Recommandations:**
- 2-3 sessions par semaine
- 4-6 exercices par session
- Utiliser les indices sans hésiter
- Contacter si bloquée >2h sur un exercice

## 📱 Accès Mobile pour Suivi

### Application Synology

1. **DS file** (iOS/Android)
   - Accéder aux rapports
   - Télécharger les CSV/HTML

2. **DS cloud** (si configuré)
   - Sync automatique des rapports
   - Consultation offline

## 🔐 Sécurité et Confidentialité

### Bonnes Pratiques

1. **Anonymisation** (si partage)
   - Remplacer nom par ID étudiant

2. **Chiffrement** des rapports
   - Si envoi par email

3. **Accès restreint**
   - Uniquement vous et l'étudiante

4. **Rétention limitée**
   - Garder rapports 1 an maximum

## 📞 Support à Distance

### Aide Technique

Si l'étudiante a un problème:

1. **Demander screenshot** du problème
2. **Vérifier les logs**:
   ```bash
   docker logs bash-slurm-training --tail 100
   ```
3. **Consulter l'historique** des tentatives
4. **Résolution à distance** via dashboard admin

### Problèmes Courants

| Problème | Diagnostic | Solution |
|----------|-----------|----------|
| Validation échoue | Historique tentatives | Voir commande exacte tapée |
| Terminal ne répond pas | Logs WebSocket | Redémarrer conteneur |
| Progression non sauvegardée | Vérifier BDD | Backup et restore |

## ✅ Checklist Suivi à Distance

- [ ] Dashboard admin accessible
- [ ] Export automatique configuré (quotidien)
- [ ] Notification email configurée (hebdomadaire)
- [ ] Rapports testés et lisibles
- [ ] Accès aux rapports depuis mobile testé
- [ ] Script de monitoring en place
- [ ] Communication avec étudiante établie
- [ ] Calendrier de suivi défini
- [ ] Backup automatique configuré
- [ ] Procédure d'urgence documentée

## 🎓 Conseils Pédagogiques

### Motivation à Distance

1. **Feedback rapide** (<24h)
2. **Encouragements** réguliers
3. **Célébrer** les réussites
4. **Contextualiser** l'apprentissage
5. **Proposer** des défis bonus

### Suivi Efficace

- **Ne pas surcharger** de rapports
- **Se concentrer** sur les tendances
- **Intervenir** uniquement si nécessaire
- **Laisser** l'autonomie
- **Être disponible** pour questions

## 📊 Exemple de Tableau de Bord Personnel

Vous pouvez créer un fichier Excel/Google Sheets:

| Date | Semaine | Ex. Complétés | Points | Taux | Note |
|------|---------|---------------|--------|------|------|
| 20/11 | 1 | 12/12 | 145 | 100% | Excellent départ! |
| 27/11 | 2 | 8/12 | 140 | 67% | En cours |
| ... | ... | ... | ... | ... | ... |

---

**Temps de configuration initial:** 1-2 heures
**Temps de suivi hebdomadaire:** 15-30 minutes
**Efficacité:** Suivi complet sans être intrusif
