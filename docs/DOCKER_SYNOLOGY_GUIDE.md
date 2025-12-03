# Guide de Déploiement sur Synology NAS avec Docker

## 🎯 Solution pour Suivi à Distance (Zimbabwe)

Ce guide vous permet de déployer le système sur votre Synology NAS et de suivre la progression de l'étudiante au Zimbabwe à distance.

## 📋 Prérequis Synology

1. **Synology NAS** avec DSM 7.0 ou supérieur
2. **Docker** installé sur le NAS (via Package Center)
3. **SSH activé** (optionnel mais recommandé)
4. **Port 3000 disponible** (ou un autre port de votre choix)

## 🚀 Installation sur Synology

### Méthode 1: Via l'Interface Web Docker (Recommandé)

#### Étape 1: Préparer les fichiers

1. **Télécharger le projet** sur votre ordinateur
2. **Compresser** le dossier `student-training` en ZIP
3. **Uploader** sur le NAS dans `/docker/bash-training/`

#### Étape 2: Construire l'image Docker

Via SSH sur le NAS:

```bash
# Se connecter au NAS
ssh admin@votre-nas.local

# Aller dans le dossier
cd /volume1/docker/bash-training/

# Construire l'image
sudo docker build -t bash-training:latest .

# Vérifier que l'image est créée
sudo docker images
```

#### Étape 3: Créer le conteneur

Via Docker UI de Synology:

1. Ouvrir **Docker** dans le Package Center
2. Aller dans **Image** → Sélectionner `bash-training:latest`
3. Cliquer **Lancer**
4. Configurer:
   - **Nom du conteneur:** bash-slurm-training
   - **Port:** 3000 → 3000 (ou 8080 → 3000 si conflit)
   - **Volumes:**
     - `/volume1/docker/bash-training/database` → `/app/database`
     - `/volume1/docker/bash-training/user_terminals` → `/app/user_terminals`
   - **Variables d'environnement:**
     - `NODE_ENV=production`
     - `SESSION_SECRET=CHANGEZ_CE_SECRET_ICI`
   - **Auto-restart:** Oui

5. Démarrer le conteneur

### Méthode 2: Via docker-compose (Plus Simple)

Via SSH:

```bash
# Se connecter au NAS
ssh admin@votre-nas.local

# Aller dans le dossier
cd /volume1/docker/bash-training/

# Générer un secret aléatoire fort
SECRET=$(openssl rand -base64 48)
echo "Votre secret: $SECRET"

# Éditer docker-compose.yml pour ajouter le secret
nano docker-compose.yml
# Remplacer SESSION_SECRET par la valeur générée

# Démarrer
sudo docker-compose up -d

# Vérifier que ça tourne
sudo docker-compose ps
sudo docker-compose logs -f
```

## 🌐 Accès à l'Application

### Depuis le Réseau Local

```
http://IP_DE_VOTRE_NAS:3000
```

### Depuis Internet (pour l'étudiante au Zimbabwe)

#### Option A: QuickConnect Synology (Le Plus Simple)

1. Activer **QuickConnect** dans DSM
2. Configurer un nom QuickConnect (ex: `votre-nas.quickconnect.to`)
3. Créer une **règle de reverse proxy** dans DSM:
   - Source: `votre-nas.quickconnect.to/training`
   - Destination: `localhost:3000`

Accès: `https://votre-nas.quickconnect.to/training`

#### Option B: DDNS + Port Forwarding

1. Configurer **DDNS** dans DSM
2. **Ouvrir le port 3000** sur votre routeur → NAS
3. **Certificat SSL** via Let's Encrypt (dans DSM)
4. Configurer **Reverse Proxy** pour HTTPS

Accès: `https://votre-domaine.ddns.net:3000`

#### Option C: VPN (Plus Sécurisé)

1. Activer **VPN Server** sur le NAS
2. Donner accès VPN à l'étudiante
3. Elle se connecte via VPN puis accède: `http://IP_NAS_LOCAL:3000`

## 📊 Suivi de Progression à Distance

### 1. Export Automatique de Progression

Créer une tâche planifiée sur le NAS:

```bash
# Se connecter au NAS
ssh admin@votre-nas.local

# Créer un script d'export quotidien
cat > /volume1/docker/bash-training/export-daily.sh << 'EOF'
#!/bin/bash
cd /volume1/docker/bash-training
sudo docker exec bash-slurm-training node scripts/export-progress.js
# Copier les exports vers un dossier partagé
cp -r exports /volume1/shared/training-reports/$(date +%Y-%m-%d)/
EOF

chmod +x /volume1/docker/bash-training/export-daily.sh
```

Dans **Panneau de configuration** → **Planificateur de tâches**:
- Créer une tâche quotidienne
- Script: `/volume1/docker/bash-training/export-daily.sh`
- Heure: 23:00 (tous les jours)

### 2. Accès Direct à la Base de Données

```bash
# Copier la BDD depuis le conteneur
sudo docker cp bash-slurm-training:/app/database/training.db ./training_backup.db

# Lire la BDD avec sqlite3
sudo docker exec -it bash-slurm-training sqlite3 /app/database/training.db

# Requêtes SQL utiles:
SELECT username, email,
       (SELECT COUNT(*) FROM user_progress WHERE user_id = users.id AND completed = 1) as completed
FROM users WHERE role = 'student';
```

### 3. Export Manuel de Progression

Ajouter au `package.json`:

```json
"scripts": {
  "export": "node scripts/export-progress.js"
}
```

Puis dans le conteneur:

```bash
sudo docker exec bash-slurm-training npm run export
sudo docker cp bash-slurm-training:/app/exports ./progression-etudiante/
```

### 4. Dashboard Admin via Web

L'instructeur (vous) peut:

1. Accéder à `https://votre-nas.quickconnect.to/training/admin.html`
2. Se connecter avec un compte admin
3. Voir en temps réel:
   - Progression de l'étudiante
   - Exercices complétés
   - Points gagnés
   - Temps passé sur chaque exercice

## 📧 Notifications Automatiques

### Script de Notification par Email

```bash
# Installer ssmtp sur le NAS (si pas déjà fait)
# Créer un script de notification

cat > /volume1/docker/bash-training/notify-progress.sh << 'EOF'
#!/bin/bash

# Export progression
cd /volume1/docker/bash-training
sudo docker exec bash-slurm-training node scripts/export-progress.js

# Récupérer le dernier rapport
LATEST_REPORT=$(ls -t exports/rapport_*.html | head -1)

# Envoyer par email (nécessite configuration email sur NAS)
if [ -f "$LATEST_REPORT" ]; then
    /usr/bin/synomailutil --send \
        --to "votre.email@example.com" \
        --subject "Rapport Progression - Formation Bash" \
        --attach "$LATEST_REPORT"
fi
EOF

chmod +x /volume1/docker/bash-training/notify-progress.sh
```

Planifier l'envoi hebdomadaire dans le Planificateur de tâches.

## 🔧 Maintenance et Monitoring

### Logs du Conteneur

```bash
# Voir les logs en temps réel
sudo docker logs -f bash-slurm-training

# Dernières 100 lignes
sudo docker logs --tail 100 bash-slurm-training
```

### Mise à Jour

```bash
# Sauvegarder la BDD
sudo docker cp bash-slurm-training:/app/database/training.db ./backup/

# Arrêter le conteneur
sudo docker-compose down

# Récupérer les nouvelles modifications (si mises à jour)
git pull

# Reconstruire
sudo docker-compose build

# Redémarrer
sudo docker-compose up -d
```

### Sauvegarde Automatique

Dans DSM → **Hyper Backup**:
- Créer une tâche de backup
- Inclure `/volume1/docker/bash-training/database/`
- Fréquence: Quotidienne
- Destination: Cloud ou disque externe

## 🌍 Communication avec l'Étudiante au Zimbabwe

### Configuration Recommandée

1. **Accès Web:**
   - URL: `https://votre-nas.quickconnect.to/training`
   - Créer son compte étudiant
   - Mot de passe fort

2. **Suivi Instructeur:**
   - Dashboard admin pour vous
   - Exports automatiques quotidiens
   - Notifications hebdomadaires

3. **Support:**
   - Email ou chat pour questions
   - Accès aux indices dans les exercices
   - Documentation complète accessible

### Workflow Typique

```
┌─────────────────┐
│ Étudiante (ZW)  │
│                 │
│ Fait exercices  │
│ via navigateur  │
└────────┬────────┘
         │
         │ Internet
         │
         ▼
┌─────────────────┐
│   Synology NAS  │
│   (Votre lieu)  │
│                 │
│ Docker Container│
│ Base de données │
└────────┬────────┘
         │
         │ Export quotidien
         │
         ▼
┌─────────────────┐
│ Vous (France?)  │
│                 │
│ Dashboard admin │
│ Rapports HTML   │
│ CSV/JSON        │
└─────────────────┘
```

## 📱 Accès Mobile

L'interface est responsive, l'étudiante peut utiliser:
- Ordinateur (recommandé pour le terminal)
- Tablette
- Smartphone (pour consultation)

## 🔒 Sécurité

### Recommandations

1. **HTTPS obligatoire** (Let's Encrypt via DSM)
2. **Firewall** configuré sur le NAS
3. **Fail2ban** activé
4. **Mots de passe forts** pour tous les comptes
5. **2FA** activé sur DSM
6. **Sauvegardes** régulières
7. **Logs** surveillés

### Limitation d'accès

Dans DSM → **Firewall**:
- Autoriser seulement le Zimbabwe (si IP fixe)
- Ou limiter les tentatives de connexion

## 📊 Rapports Disponibles

Trois formats générés automatiquement:

1. **JSON** - Données complètes machine-readable
   - `exports/progress_YYYY-MM-DD.json`

2. **CSV** - Import Excel/Google Sheets
   - `exports/progress_summary_YYYY-MM-DD.csv`
   - `exports/progress_detailed_YYYY-MM-DD.csv`

3. **HTML** - Rapport visuel imprimable
   - `exports/rapport_YYYY-MM-DD.html`

## 🆘 Dépannage

### Conteneur ne démarre pas

```bash
sudo docker logs bash-slurm-training
sudo docker-compose logs
```

### Base de données corrompue

```bash
# Restaurer depuis backup
sudo docker cp backup/training.db bash-slurm-training:/app/database/training.db
sudo docker restart bash-slurm-training
```

### Port déjà utilisé

Modifier `docker-compose.yml`:
```yaml
ports:
  - "8080:3000"  # Utiliser port 8080 au lieu de 3000
```

## ✅ Checklist Déploiement

- [ ] Docker installé sur Synology
- [ ] Projet uploadé sur NAS
- [ ] Image Docker construite
- [ ] Conteneur démarré et fonctionnel
- [ ] Secret de session changé
- [ ] Accès web testé localement
- [ ] QuickConnect ou DDNS configuré
- [ ] HTTPS activé
- [ ] Compte admin créé
- [ ] Compte étudiante créé (ou elle le crée)
- [ ] Export automatique configuré
- [ ] Sauvegarde automatique activée
- [ ] URL communiquée à l'étudiante
- [ ] Instructions d'utilisation envoyées
- [ ] Premier test effectué

## 📞 Support

Pour questions spécifiques à Synology:
- Forums Synology
- Documentation DSM
- Support Synology

Pour questions sur l'application:
- Consultez README.md
- Vérifiez les logs Docker
- Testez localement d'abord

---

**Temps de déploiement estimé:** 30-60 minutes
**Difficulté:** Moyenne (si familier avec Docker/Synology)
**Avantage:** Accès 24/7 depuis n'importe où dans le monde
