# Guide d'Installation - Formation Bash & SLURM

## Prérequis

### Système d'exploitation
- Linux (recommandé)
- macOS
- Windows avec WSL2 (Windows Subsystem for Linux)

### Logiciels requis

1. **Node.js** (version 14 ou supérieure)
   - Télécharger depuis: https://nodejs.org/
   - Vérifier l'installation: `node --version`

2. **npm** (inclus avec Node.js)
   - Vérifier l'installation: `npm --version`

3. **Bash** (généralement préinstallé sur Linux/macOS)
   - Vérifier l'installation: `bash --version`

## Installation Automatique

### Méthode rapide

```bash
# 1. Cloner le dépôt
git clone <url-du-depot>
cd student-training

# 2. Rendre le script d'installation exécutable
chmod +x scripts/setup.sh

# 3. Exécuter l'installation
./scripts/setup.sh
```

Le script d'installation va:
- Vérifier les prérequis
- Installer les dépendances npm
- Créer les répertoires nécessaires
- Initialiser la base de données
- Charger tous les exercices (96 exercices sur 8 semaines)

## Installation Manuelle

Si vous préférez installer manuellement:

```bash
# 1. Installer les dépendances
npm install

# 2. Créer les répertoires
mkdir -p database user_terminals sessions

# 3. Initialiser la base de données
node scripts/seed-exercises.js
node scripts/seed-advanced-exercises.js
```

## Démarrage du Serveur

### Mode Production

```bash
npm start
```

Le serveur démarre sur `http://localhost:3000`

### Mode Développement

```bash
npm run dev
```

Mode développement avec rechargement automatique (nodemon).

## Configuration

### Port du serveur

Par défaut, le serveur écoute sur le port 3000. Pour changer:

```bash
PORT=8080 npm start
```

Ou créez un fichier `.env`:

```
PORT=8080
```

### Sécurité

**Important**: Avant de déployer en production:

1. Changez le secret de session dans `server.js`:
   ```javascript
   secret: 'VOTRE-SECRET-SECURISE-ICI'
   ```

2. Configurez HTTPS (recommandé pour la production)

3. Configurez un reverse proxy (nginx, Apache)

## Vérification de l'Installation

1. Ouvrez votre navigateur à `http://localhost:3000`
2. Créez un compte étudiant
3. Vérifiez que vous pouvez accéder à la Semaine 1
4. Testez le terminal interactif dans un exercice

## Création d'un Compte Administrateur

Pour accéder au dashboard instructeur:

1. Créez un compte normalement
2. Dans la base de données, changez le rôle:

```bash
sqlite3 database/training.db
```

```sql
UPDATE users SET role = 'admin' WHERE username = 'votre_username';
.quit
```

3. Accédez au dashboard: `http://localhost:3000/admin.html`

## Structure de la Base de Données

La base de données SQLite est stockée dans `database/training.db`

Tables principales:
- `users` - Utilisateurs (étudiants et instructeurs)
- `weeks` - 8 semaines de contenu
- `exercises` - 96 exercices (12 par semaine)
- `user_progress` - Progression des étudiants
- `attempt_history` - Historique des tentatives

## Résolution des Problèmes

### Erreur: Cannot find module 'node-pty'

Sur certains systèmes, node-pty nécessite des outils de compilation:

**Ubuntu/Debian:**
```bash
sudo apt-get install build-essential python3
```

**macOS:**
```bash
xcode-select --install
```

**Windows (WSL):**
```bash
sudo apt-get install build-essential python3
```

Puis réinstallez:
```bash
npm install
```

### Le terminal ne fonctionne pas

Vérifiez que bash est installé et accessible:
```bash
which bash
```

### Port déjà utilisé

Si le port 3000 est déjà utilisé:
```bash
PORT=3001 npm start
```

### Base de données corrompue

Pour réinitialiser complètement:
```bash
rm database/training.db
node scripts/seed-exercises.js
node scripts/seed-advanced-exercises.js
```

## Sauvegarde et Restauration

### Sauvegarder la base de données

```bash
cp database/training.db database/training.db.backup
```

### Restaurer une sauvegarde

```bash
cp database/training.db.backup database/training.db
```

## Mise à Jour

Pour mettre à jour vers une nouvelle version:

```bash
git pull
npm install
```

Si de nouveaux exercices ont été ajoutés:
```bash
node scripts/seed-exercises.js
node scripts/seed-advanced-exercises.js
```

## Support

Pour obtenir de l'aide:
1. Consultez la documentation dans le dépôt
2. Vérifiez les issues GitHub existantes
3. Créez une nouvelle issue si nécessaire

## Désinstallation

```bash
# Arrêter le serveur (Ctrl+C)

# Supprimer les fichiers
cd ..
rm -rf student-training

# Ou garder la base de données
cd student-training
rm -rf node_modules
# Garder database/training.db pour réutilisation future
```
