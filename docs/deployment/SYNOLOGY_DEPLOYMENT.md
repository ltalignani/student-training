# Déploiement sur Synology NAS avec Container Manager

**Domain**: student-training.net.mivegec.fr
**Date**: 30 Novembre 2024

## 📋 Vue d'Ensemble

Ce guide explique comment déployer l'application Formation Bash & SLURM sur un NAS Synology en utilisant **Container Manager** (anciennement Docker) et le **Reverse Proxy** intégré de Synology pour gérer le HTTPS.

### Architecture

```
Internet (HTTPS)
    ↓
Synology Reverse Proxy (HTTPS → HTTP)
    ├── Certificat SSL/TLS (Let's Encrypt)
    ├── Domain: student-training.net.mivegec.fr
    └── Port 443 → Container Port 3000
        ↓
Container bash-slurm-training (HTTP)
    └── Application Node.js (port 3000)
```

**Avantages de cette approche** :
- ✅ Synology gère le HTTPS et les certificats SSL
- ✅ Pas besoin de nginx dans le container
- ✅ Interface graphique Synology pour tout configurer
- ✅ Renouvellement automatique Let's Encrypt
- ✅ Configuration simplifiée

## 🎯 Prérequis

### Sur le NAS Synology

1. **DSM 7.0 ou supérieur** installé
2. **Container Manager** installé (via Centre de paquets)
3. **Accès SSH** activé (optionnel, pour génération SESSION_SECRET)
4. **Ports 80/443** ouverts dans le pare-feu
5. **Nom de domaine** configuré : student-training.net.mivegec.fr → IP NAS

### Paquets Synology Requis

- **Container Manager** (anciennement Docker)
- **Web Station** (optionnel)

## 📝 Étape 1 : Préparer le Projet

### 1.1 Transférer les Fichiers

**Option A : Via File Station (Interface Web)**
1. Ouvrir File Station
2. Créer le dossier : `/docker/student-training/`
3. Télécharger tous les fichiers du projet dans ce dossier

**Option B : Via SSH/SFTP**
```bash
# Depuis votre machine locale
rsync -avz --progress /Users/loictalignani/student-training/ \
  admin@votre-nas.local:/volume1/docker/student-training/
```

**Structure attendue sur le NAS** :
```
/volume1/docker/student-training/
├── docker-compose.yml
├── Dockerfile
├── package.json
├── server.js
├── database/
├── public/
├── scripts/
└── ...
```

### 1.2 Créer le Fichier .env

**IMPORTANT** : Le `SESSION_SECRET` est obligatoire pour la sécurité.

**Option A : Via SSH sur le NAS**
```bash
# Se connecter au NAS en SSH
ssh admin@votre-nas.local

# Aller dans le dossier du projet
cd /volume1/docker/student-training/

# Générer un SESSION_SECRET sécurisé
openssl rand -base64 32

# Créer le fichier .env
cat > .env << EOF
NODE_ENV=production
PORT=3000
SESSION_SECRET=$(openssl rand -base64 32)
BASE_URL=https://student-training.net.mivegec.fr
TRUST_PROXY=true
EOF

# Vérifier
cat .env
```

**Option B : Via File Station**
1. Ouvrir File Station
2. Aller dans `/docker/student-training/`
3. Créer un nouveau fichier texte nommé `.env`
4. Copier ce contenu (remplacer `VOTRE_SECRET_ICI` par un secret généré) :

```bash
NODE_ENV=production
PORT=3000
SESSION_SECRET=VOTRE_SECRET_ICI
BASE_URL=https://student-training.net.mivegec.fr
TRUST_PROXY=true
```

**Pour générer SESSION_SECRET** :
- Sur Mac/Linux : `openssl rand -base64 32`
- En ligne : https://randomkeygen.com/ (choisir "CodeIgniter Encryption Keys")

## 🐳 Étape 2 : Configurer Container Manager

### 2.1 Ouvrir Container Manager

1. Ouvrir **Container Manager** depuis le menu principal DSM
2. Aller dans l'onglet **Projet**
3. Cliquer sur **Créer**

### 2.2 Créer le Projet

**Configuration du projet** :

| Champ | Valeur |
|-------|--------|
| **Nom du projet** | `student-training` |
| **Chemin** | `/docker/student-training` |
| **Source** | Créer docker-compose.yml |

**Contenu du docker-compose.yml** :
- Le fichier `docker-compose.yml` est déjà dans le dossier
- Container Manager le détectera automatiquement

### 2.3 Configuration Avancée (Optionnelle)

Dans **Paramètres** :
- ✅ Activer l'auto-redémarrage
- ✅ Activer les logs

### 2.4 Démarrer le Projet

1. Cliquer sur **Suivant**
2. Container Manager va **build** l'image (peut prendre 5-10 minutes)
3. Une fois terminé, le conteneur démarre automatiquement

### 2.5 Vérifier le Démarrage

Dans **Container Manager** → **Conteneur** :
- Statut : `En cours d'exécution` (vert)
- Nom : `bash-slurm-training`
- Port : `3000`

**Vérifier les logs** :
1. Sélectionner le conteneur `bash-slurm-training`
2. Cliquer sur **Détails**
3. Onglet **Journal**
4. Vérifier qu'il n'y a pas d'erreurs

**Message attendu** :
```
Server running on port 3000
Database initialized successfully
```

## 🔐 Étape 3 : Configurer le Reverse Proxy Synology

### 3.1 Obtenir un Certificat SSL

**Option A : Let's Encrypt (Recommandé)**

1. Ouvrir **Panneau de configuration** → **Sécurité** → **Certificat**
2. Cliquer sur **Ajouter**
3. Choisir **Ajouter un nouveau certificat**
4. Sélectionner **Obtenir un certificat auprès de Let's Encrypt**
5. Remplir :
   - **Nom de domaine** : `student-training.net.mivegec.fr`
   - **Email** : votre-email@mivegec.fr
   - Cocher **Définir comme certificat par défaut** (optionnel)
6. Cliquer sur **OK**

**Option B : Certificat Existant**

Si vous avez déjà un certificat SSL :
1. **Panneau de configuration** → **Sécurité** → **Certificat**
2. **Importer** → Sélectionner vos fichiers `.crt` et `.key`

### 3.2 Configurer le Reverse Proxy

1. Ouvrir **Panneau de configuration** → **Portail d'application** → **Reverse Proxy**
2. Cliquer sur **Créer**

**Configuration** :

**Onglet Général** :

| Champ | Valeur |
|-------|--------|
| **Nom de la règle** | `Student Training` |
| **Source** | |
| - Protocol | `HTTPS` |
| - Hostname | `student-training.net.mivegec.fr` |
| - Port | `443` |
| **Destination** | |
| - Protocol | `HTTP` |
| - Hostname | `localhost` |
| - Port | `3000` |

**Onglet En-têtes personnalisés** :

Cliquer sur **Créer** et ajouter ces en-têtes :

| Nom | Valeur |
|-----|--------|
| `X-Forwarded-Proto` | `https` |
| `X-Forwarded-For` | `$proxy_add_x_forwarded_for` |
| `X-Real-IP` | `$remote_addr` |
| `Host` | `$host` |

**Onglet WebSocket** :

✅ **Activer WebSocket**

**IMPORTANT** : Cette option est **CRITIQUE** pour les terminaux interactifs !

### 3.3 Configurer le Certificat

1. Retourner dans **Panneau de configuration** → **Sécurité** → **Certificat**
2. Cliquer sur **Configurer**
3. Dans la liste, trouver **student-training.net.mivegec.fr**
4. Assigner le certificat Let's Encrypt
5. Cliquer sur **OK**

## 🔑 Étape 4 : Créer un Compte Administrateur

**Important** : Vous avez besoin d'un compte admin pour accéder au dashboard instructeur (`/admin.html`).

### 4.1 Méthode 1 : Via LDAP (Recommandé) ✅

**Si l'authentification LDAP est activée** (voir [LDAP_AUTHENTICATION.md](../LDAP_AUTHENTICATION.md)) :

1. **Créer le groupe instructors dans Synology** :
   - Ouvrir **Panneau de configuration** → **Utilisateur** → **Groupe**
   - Cliquer sur **Créer**
   - Nom du groupe : `instructors`
   - Cliquer sur **OK**

2. **Ajouter votre utilisateur au groupe** :
   - Dans la liste des groupes, sélectionner `instructors`
   - Cliquer sur **Modifier**
   - Onglet **Membres** → Cocher votre nom d'utilisateur
   - Cliquer sur **OK**

3. **Se connecter à l'application** :
   - Aller sur `https://student-training.net.mivegec.fr`
   - Se connecter avec vos identifiants LDAP
   - Vous obtenez automatiquement le rôle admin

4. **Vérifier l'accès admin** :
   - Aller sur `https://student-training.net.mivegec.fr/admin.html`
   - Le dashboard instructeur doit s'afficher

**Avantages** :
- ✅ Pas besoin d'accès terminal
- ✅ Gestion centralisée via Synology
- ✅ Facile d'ajouter/retirer des instructeurs
- ✅ Synchronisation automatique des rôles

### 4.2 Méthode 2 : Via Container Manager Terminal (GUI)

**Si LDAP n'est pas activé**, utilisez le terminal intégré de Container Manager :

1. **Créer d'abord un compte utilisateur** :
   - Aller sur `https://student-training.net.mivegec.fr`
   - Créer un compte normalement (nom d'utilisateur, email, mot de passe)
   - Se connecter pour vérifier que le compte fonctionne

2. **Ouvrir le terminal du conteneur** :
   - Container Manager → **Conteneur**
   - Sélectionner `bash-slurm-training`
   - Cliquer sur **Détails**
   - Onglet **Terminal**
   - Sélectionner **Créer** → **Lancer avec la commande suivante** : `/bin/sh`
   - Cliquer sur **Créer**

3. **Promouvoir le compte en admin** :
   ```bash
   # Dans le terminal du conteneur
   sqlite3 /app/database/training.db

   # Dans sqlite3, taper :
   UPDATE users SET role = 'admin' WHERE username = 'votre_username';
   .quit
   ```

4. **Vérifier** :
   - Se déconnecter de l'application
   - Se reconnecter
   - Accéder à `/admin.html`

### 4.3 Méthode 3 : Via SSH (Optionnel)

**Si vous avez activé SSH** sur le NAS :

```bash
# Se connecter au NAS
ssh admin@votre-nas.local

# Accéder à la base de données via le conteneur
docker exec -it bash-slurm-training sqlite3 /app/database/training.db

# Promouvoir l'utilisateur
UPDATE users SET role = 'admin' WHERE username = 'votre_username';
.quit
```

## ✅ Étape 5 : Vérification

### 5.1 Test de Connectivité

**Depuis un navigateur** :

1. Aller sur : `http://student-training.net.mivegec.fr`
   - Doit rediriger vers HTTPS automatiquement

2. Aller sur : `https://student-training.net.mivegec.fr`
   - Page de connexion doit s'afficher
   - Certificat SSL valide (cadenas vert)

### 5.2 Test de l'Application

1. **Créer un compte** :
   - Nom d'utilisateur : `test`
   - Email : `test@example.com`
   - Mot de passe : `test123`

2. **Se connecter**

3. **Tester un terminal** :
   - Ouvrir une semaine
   - Ouvrir un exercice
   - Le terminal doit s'afficher et répondre aux commandes

4. **Tester une validation** :
   - Taper une commande (ex: `pwd`)
   - Valider l'exercice
   - La validation doit fonctionner

### 5.3 Vérifier les Logs

**Container Manager** :
```
Container Manager → Conteneur → bash-slurm-training → Détails → Journal
```

**Logs attendus** :
```
Server running on port 3000
WebSocket connection established
Terminal created for user 1
```

## 🔧 Configuration DNS

### DNS Interne (Réseau Local)

Si vous utilisez un DNS interne (ex: serveur DNS local) :

1. Ajouter un enregistrement A :
   ```
   student-training.net.mivegec.fr → IP_LAN_NAS
   ```

### DNS Public

Si accessible depuis Internet :

1. Configurer le DNS chez votre registrar :
   ```
   Type: A
   Nom: student-training.net.mivegec.fr
   Valeur: IP_PUBLIQUE_NAS
   TTL: 3600
   ```

2. Configurer le **Port Forwarding** sur votre routeur :
   ```
   Port externe 443 → IP_LAN_NAS:443
   Port externe 80 → IP_LAN_NAS:80 (pour Let's Encrypt)
   ```

## 🛠️ Maintenance

### Mettre à Jour l'Application

1. **Arrêter le conteneur** :
   - Container Manager → Projet → student-training → **Arrêter**

2. **Sauvegarder la base de données** :
   ```bash
   # Via SSH
   cd /volume1/docker/student-training/
   cp database/training.db database/training.db.backup
   ```

3. **Mettre à jour les fichiers** :
   - Remplacer les fichiers via File Station ou SSH

4. **Reconstruire et redémarrer** :
   - Container Manager → Projet → student-training
   - Actions → **Reconstruire**
   - Une fois terminé : **Démarrer**

### Sauvegardes Automatiques

**Via Task Scheduler** :

1. Ouvrir **Panneau de configuration** → **Planificateur de tâches**
2. Créer une nouvelle tâche :
   - Type : **Script défini par l'utilisateur**
   - Planification : **Quotidienne à 2h00**
   - Script :

```bash
#!/bin/bash
# Sauvegarde de la base de données Formation Bash & SLURM

BACKUP_DIR="/volume1/backups/student-training"
SOURCE_DIR="/volume1/docker/student-training"
DATE=$(date +%Y-%m-%d_%H-%M-%S)

# Créer le dossier de sauvegarde
mkdir -p "$BACKUP_DIR"

# Sauvegarder la base de données
cp "$SOURCE_DIR/database/training.db" "$BACKUP_DIR/training_${DATE}.db"

# Sauvegarder les terminaux utilisateurs (optionnel)
tar -czf "$BACKUP_DIR/user_terminals_${DATE}.tar.gz" "$SOURCE_DIR/user_terminals/"

# Garder seulement les 7 dernières sauvegardes
find "$BACKUP_DIR" -name "training_*.db" -mtime +7 -delete
find "$BACKUP_DIR" -name "user_terminals_*.tar.gz" -mtime +7 -delete

echo "Sauvegarde terminée : $DATE"
```

### Surveiller les Logs

**Via Container Manager** :
- Container Manager → Conteneur → bash-slurm-training → Journal

**Via SSH** :
```bash
# Logs du conteneur
docker logs -f bash-slurm-training

# Logs de l'application
tail -f /volume1/docker/student-training/logs/*.log
```

## ❌ Résolution de Problèmes

### Le conteneur ne démarre pas

**Vérifier** :
```bash
# Via SSH
cd /volume1/docker/student-training/
docker-compose logs
```

**Causes courantes** :
- ❌ Fichier `.env` manquant → Créer le fichier
- ❌ SESSION_SECRET non défini → Vérifier `.env`
- ❌ Port 3000 déjà utilisé → Changer le port

### Le terminal ne fonctionne pas

**Vérifier** :
1. **WebSocket activé** dans Reverse Proxy
2. **Logs du conteneur** pour erreurs node-pty
3. **Permissions** du dossier user_terminals

**Solution** :
```bash
# Via SSH
cd /volume1/docker/student-training/
chmod -R 755 user_terminals/
docker-compose restart
```

### Erreur "Invalid Session"

**Cause** : SESSION_SECRET a changé ou n'est pas défini

**Solution** :
1. Vérifier que `.env` existe et contient SESSION_SECRET
2. Redémarrer le conteneur
3. Vider les cookies du navigateur

### Certificat SSL non reconnu

**Vérifier** :
1. Certificat Let's Encrypt obtenu et valide
2. Certificat assigné dans Panneau de configuration → Certificat → Configurer
3. Reverse Proxy configuré en HTTPS (port 443)

## 📊 Monitoring

### Ressources Utilisées

**Container Manager** → **Conteneur** → Sélectionner `bash-slurm-training` :
- CPU : ~5-10% en utilisation normale
- RAM : ~200-500 MB
- Réseau : Variable selon utilisation

### Espace Disque

```bash
# Via SSH
du -sh /volume1/docker/student-training/database/
du -sh /volume1/docker/student-training/user_terminals/
```

**Nettoyage si nécessaire** :
```bash
# Supprimer les vieux terminaux utilisateurs (>30 jours)
find /volume1/docker/student-training/user_terminals/ -type d -mtime +30 -exec rm -rf {} \;
```

## 🔒 Sécurité

### Checklist de Sécurité

- [ ] ✅ SESSION_SECRET changé (pas la valeur par défaut)
- [ ] ✅ Certificat SSL Let's Encrypt actif
- [ ] ✅ HTTPS forcé (redirection HTTP → HTTPS)
- [ ] ✅ Pare-feu configuré (ports 80/443 uniquement)
- [ ] ✅ Sauvegardes automatiques configurées
- [ ] ✅ Mise à jour régulière de DSM et Container Manager
- [ ] ✅ WebSocket activé dans Reverse Proxy

### Renforcement

**Pare-feu Synology** :
1. Panneau de configuration → Sécurité → Pare-feu
2. Créer une règle :
   - Autoriser ports 80, 443 (HTTPS)
   - Bloquer tout le reste

**Protection DDoS** :
1. Panneau de configuration → Sécurité → Protection
2. Activer la protection automatique

## 📝 Notes Importantes

### Spécificités Synology

1. **Chemins des volumes** : Toujours commencer par `/volume1/` (ou `/volume2/` selon config)

2. **Container Manager vs Docker CLI** :
   - Container Manager = Interface graphique
   - Docker CLI via SSH = Ligne de commande (les deux fonctionnent)

3. **Reverse Proxy vs Nginx** :
   - Synology Reverse Proxy gère le HTTPS
   - Pas besoin de nginx dans le container

4. **Renouvellement Let's Encrypt** :
   - Automatique via Synology (tous les 90 jours)
   - Aucune action requise

### Performances

Pour **50 étudiants simultanés** :
- **RAM NAS** : 4 GB minimum recommandé
- **CPU** : Dual-core minimum
- **Stockage** : 10 GB minimum pour l'application

### Accès depuis l'extérieur

Si vous voulez que les étudiants accèdent depuis Internet :

1. **Port Forwarding** sur le routeur :
   ```
   443 (externe) → IP_NAS:443 (interne)
   80 (externe) → IP_NAS:80 (interne)
   ```

2. **DNS public** configuré

3. **Certificat Let's Encrypt** avec validation du domaine

## 🎯 Résumé des Étapes

1. ✅ Transférer les fichiers sur le NAS (`/volume1/docker/student-training/`)
2. ✅ Créer le fichier `.env` avec SESSION_SECRET
3. ✅ Créer le projet dans Container Manager
4. ✅ Obtenir un certificat Let's Encrypt
5. ✅ Configurer le Reverse Proxy (HTTPS + WebSocket)
6. ✅ Créer un compte administrateur (LDAP ou Container Manager Terminal)
7. ✅ Tester l'application
8. ✅ Configurer les sauvegardes automatiques

**Note** : Pour créer des comptes admin sans accès terminal SSH, utilisez :
- **Méthode recommandée** : LDAP avec groupe `instructors` (automatique)
- **Alternative** : Terminal intégré de Container Manager (GUI)

## 🔗 Fichiers Associés

- [docker-compose.yml](docker-compose.yml) - Configuration simplifiée pour Synology
- [.env.example](.env.example) - Template variables d'environnement
- [DOCKER_DEPLOYMENT.md](DOCKER_DEPLOYMENT.md) - Guide Docker général
- [README.md](README.md) - Documentation principale

---

**Date de création** : 30 Novembre 2024
**Plateforme** : Synology DSM 7.x avec Container Manager
**Domain** : student-training.net.mivegec.fr
**Statut** : ✅ Prêt pour déploiement
