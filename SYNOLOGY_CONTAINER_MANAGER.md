# 🖥️ Déploiement via Synology Container Manager

> **Important:** Ce guide est pour déployer via l'interface Container Manager de Synology (DSM), sans accès SSH.

## 📋 Prérequis

- Accès à DSM (interface web Synology)
- Container Manager installé
- Accès au répertoire partagé où se trouve l'application

---

## 🎯 Situation actuelle

D'après les logs, **le container démarre correctement** :
- ✅ Base de données créée
- ✅ Serveur lancé sur port 3000
- ⚠️ Warning MemoryStore (normal, ignorez-le)

**Le problème** : Boutons connexion/inscription inopérants
**La cause** : `NODE_ENV=production` avec cookies sécurisés en accès HTTP

---

## 🚀 Solution via Container Manager

### Étape 1: Préparer les fichiers sur votre Mac

```bash
cd /Users/loictalignani/student-training

# Vérifier les fichiers
./check-fix.sh
```

### Étape 2: Transférer vers le NAS

#### Option A: Via Synology Drive ou File Station

1. Ouvrir **File Station** dans DSM
2. Naviguer vers le dossier de l'application
3. Glisser-déposer ces fichiers :
   - `docker-compose.test.yml`
   - `Dockerfile`
   - `.dockerignore`
   - `.env.test`
   - `.env.production`

#### Option B: Via SMB/AFP (Finder sur Mac)

1. Se connecter au NAS via Finder (Cmd+K)
2. `smb://votre-nas.local`
3. Naviguer vers le dossier de l'application
4. Copier les fichiers ci-dessus

### Étape 3: Modifier le container dans Container Manager

#### 3.1 Arrêter le container actuel

1. DSM → **Container Manager**
2. Onglet **Container**
3. Sélectionner `bash-slurm-training-test`
4. Cliquer **Action** → **Arrêter**
5. Cliquer **Action** → **Supprimer** (les données persistent dans les volumes)

#### 3.2 Recréer le container avec la bonne configuration

**Option 1: Via docker-compose.test.yml (RECOMMANDÉ)**

1. Container Manager → Onglet **Projet**
2. Cliquer **Créer**
3. Nom du projet : `bash-training-test`
4. Chemin : Sélectionner le dossier contenant `docker-compose.test.yml`
5. Source : **Créer docker-compose.yml**
6. Sélectionner le fichier `docker-compose.test.yml`
7. **Variables d'environnement** → Ajouter :
   ```
   NODE_ENV=development
   SESSION_SECRET=test-secret-change-me
   BASE_URL=http://localhost:3001
   TRUST_PROXY=false
   LDAP_ENABLED=false
   ```
8. Cliquer **Suivant** puis **Terminé**

**Option 2: Via Container Manager manuellement**

Si l'option 1 ne fonctionne pas :

1. Container Manager → **Conteneur**
2. Cliquer **Créer** → **Créer via Image**
3. **Build from Dockerfile** :
   - Chemin du Dockerfile : Sélectionner votre `Dockerfile`
   - Nom de l'image : `bash-training-test`
   - Cliquer **Build**
4. Une fois l'image créée, **Créer un container** :

**Paramètres généraux:**
- Nom : `bash-slurm-training-test`
- Activer le redémarrage automatique

**Paramètres réseau:**
- Port local : `3001` → Port du container : `3000`

**Paramètres de volume:**
- `/path/to/app/database` → `/app/database`
- `/path/to/app/user_terminals` → `/app/user_terminals`
- `/path/to/app/logs` → `/app/logs`

**Variables d'environnement:**
```
NODE_ENV=development
PORT=3000
SESSION_SECRET=test-secret-change-me
BASE_URL=http://localhost:3001
TRUST_PROXY=false
LDAP_ENABLED=false
LDAP_URL=ldap://localhost:389
LDAP_BASE_DN=dc=example,dc=com
LDAP_USER_SEARCH_FILTER=(uid={{username}})
LDAP_ADMIN_GROUP=instructors
LDAP_TIMEOUT=5000
```

### Étape 4: Vérifier le démarrage

1. Container Manager → **Container**
2. Vérifier que `bash-slurm-training-test` est **En cours d'exécution**
3. Cliquer sur le container → **Détails**
4. Onglet **Journal** :
   - ✅ `Database tables created`
   - ✅ `Connected to SQLite database`
   - ✅ `Server running on http://localhost:3000`
   - ⚠️ Warning MemoryStore (ignorez-le, c'est normal)

### Étape 5: Tester

1. Ouvrir le navigateur : `http://nas-ip:3001`
2. Cliquer sur **Inscription**
3. Créer un utilisateur test
4. **Se connecter**

---

## 🔍 Diagnostic via Container Manager

### Vérifier les variables d'environnement

1. Container Manager → **Container**
2. Sélectionner `bash-slurm-training-test`
3. **Action** → **Modifier**
4. Onglet **Variables d'environnement**
5. **Vérifier** que `NODE_ENV=development`

### Voir les logs

1. Container Manager → **Container**
2. Cliquer sur `bash-slurm-training-test`
3. Onglet **Journal**
4. Chercher des erreurs

**Logs normaux attendus:**
```
Connected to SQLite database
Database tables created
Server running on http://localhost:3000
Warning: connect.session() MemoryStore...  ← NORMAL, ignorez
```

**Logs en cas de problème:**
```
Error: Invalid ELF header  ← Rebuild nécessaire
ECONNREFUSED  ← Problème de connexion
Port already in use  ← Port 3000 déjà utilisé
```

### Vérifier les volumes

1. Container Manager → **Container**
2. Sélectionner le container
3. **Action** → **Modifier**
4. Onglet **Volume**
5. Vérifier que les 3 volumes sont montés :
   - `/app/database` → Dossier local
   - `/app/user_terminals` → Dossier local
   - `/app/logs` → Dossier local

---

## 🐛 Résolution de problèmes

### Problème 1: Boutons toujours inopérants

**Vérifier la variable NODE_ENV:**

1. Container Manager → Container → bash-slurm-training-test
2. Action → Modifier → Variables d'environnement
3. Vérifier `NODE_ENV=development`
4. Si `NODE_ENV=production`, **changer en development**
5. Arrêter et redémarrer le container

**Vérifier les cookies dans le navigateur:**

1. F12 → Onglet **Application** (Chrome) ou **Storage** (Firefox)
2. Section **Cookies**
3. `http://nas-ip:3001`
4. Chercher `connect.sid`
5. Vérifier que `Secure: false` (ou vide)

### Problème 2: "Invalid ELF header" au démarrage

**Cause:** Modules natifs pas recompilés pour l'architecture

**Solution:**

1. Container Manager → **Image**
2. Supprimer l'image existante
3. Reconstruire avec le nouveau `Dockerfile` :
   - Container Manager → **Créer** → **Build from Dockerfile**
   - Sélectionner le `Dockerfile` modifié
   - Build

### Problème 3: Container démarre puis s'arrête

**Vérifier les logs:**

1. Container Manager → Container
2. Cliquer sur le container (même arrêté)
3. Onglet **Journal**
4. Chercher l'erreur exacte

**Erreurs courantes:**

| Erreur | Solution |
|--------|----------|
| `Port 3000 already in use` | Changer le port ou arrêter l'autre container |
| `Cannot write to /app/database` | Vérifier les permissions du volume |
| `Module not found` | Rebuild l'image |

### Problème 4: Base de données verrouillée

**Solution:**

1. Container Manager → Arrêter le container
2. File Station → Naviguer vers `/app/database/`
3. Supprimer les fichiers :
   - `training.db-shm`
   - `training.db-wal`
4. **Ne PAS supprimer** `training.db`
5. Redémarrer le container

---

## 📊 Checklist de validation

### Container
- [ ] Container en cours d'exécution
- [ ] Logs sans erreurs (ignorez warning MemoryStore)
- [ ] `NODE_ENV=development` configuré
- [ ] Port 3001 mappé vers 3000

### Volumes
- [ ] Volume `/app/database` monté
- [ ] Volume `/app/user_terminals` monté
- [ ] Volume `/app/logs` monté

### Test fonctionnel
- [ ] Page http://nas-ip:3001 accessible
- [ ] Onglet "Inscription" visible
- [ ] Création d'utilisateur réussie
- [ ] Connexion fonctionne
- [ ] Interface principale s'affiche
- [ ] Terminal interactif fonctionne

---

## 🔄 Rebuild complet via Container Manager

Si tout échoue, voici comment faire un rebuild complet :

### Étape 1: Sauvegarder les données

1. File Station → Naviguer vers le dossier de l'app
2. Copier `database/training.db` vers un endroit sûr

### Étape 2: Nettoyer

1. Container Manager → **Container** → Supprimer `bash-slurm-training-test`
2. Container Manager → **Image** → Supprimer les anciennes images
3. Container Manager → **Volume** → Vérifier que les volumes persistent

### Étape 3: Rebuild l'image

1. Container Manager → **Image**
2. **Créer** → **Build from Dockerfile**
3. Nom : `bash-training-test`
4. Chemin du Dockerfile : Sélectionner votre `Dockerfile`
5. Cliquer **Build**
6. Attendre la fin du build (peut prendre 10-15 minutes)

### Étape 4: Créer le container

1. Container Manager → **Container** → **Créer**
2. Sélectionner l'image `bash-training-test`
3. Configurer comme décrit dans "Étape 3.2" ci-dessus

### Étape 5: Restaurer les données si nécessaire

1. File Station → Copier `training.db` dans `/app/database/`

---

## 📝 Variables d'environnement complètes

Pour copier-coller dans Container Manager :

**Environnement de TEST (port 3001):**
```
NODE_ENV=development
PORT=3000
SESSION_SECRET=test-secret-change-me
BASE_URL=http://localhost:3001
TRUST_PROXY=false
LDAP_ENABLED=false
LDAP_URL=ldap://localhost:389
LDAP_BASE_DN=dc=example,dc=com
LDAP_BIND_DN=
LDAP_BIND_PASSWORD=
LDAP_USER_SEARCH_BASE=
LDAP_USER_SEARCH_FILTER=(uid={{username}})
LDAP_GROUP_SEARCH_BASE=
LDAP_ADMIN_GROUP=instructors
LDAP_TIMEOUT=5000
```

**Environnement de PRODUCTION (derrière reverse proxy):**
```
NODE_ENV=production
PORT=3000
SESSION_SECRET=CHANGEZ_MOI_UTILISEZ_OPENSSL_RAND_BASE64_32
BASE_URL=https://student-training.net.mivegec.fr
TRUST_PROXY=true
LDAP_ENABLED=false
LDAP_URL=ldap://your-ldap-server:389
LDAP_BASE_DN=dc=example,dc=com
LDAP_BIND_DN=cn=admin,dc=example,dc=com
LDAP_BIND_PASSWORD=your_password
LDAP_USER_SEARCH_BASE=ou=users,dc=example,dc=com
LDAP_USER_SEARCH_FILTER=(uid={{username}})
LDAP_GROUP_SEARCH_BASE=ou=groups,dc=example,dc=com
LDAP_ADMIN_GROUP=instructors
LDAP_TIMEOUT=5000
```

---

## 🎯 Résumé pour Container Manager

| Action | Via Container Manager |
|--------|----------------------|
| **Arrêter** | Container → Action → Arrêter |
| **Redémarrer** | Container → Action → Redémarrer |
| **Voir logs** | Container → Cliquer dessus → Journal |
| **Variables env** | Container → Action → Modifier → Variables d'environnement |
| **Rebuild** | Image → Créer → Build from Dockerfile |
| **Volumes** | Container → Action → Modifier → Volume |

---

## ⚠️ Important pour Synology

**Ce qui persiste après arrêt/redémarrage:**
- ✅ Base de données (dans volume `/app/database`)
- ✅ Terminaux utilisateurs (dans volume `/app/user_terminals`)
- ✅ Logs (dans volume `/app/logs`)

**Ce qui est perdu après suppression du container:**
- ❌ Configuration du container (port, variables env, etc.)
- ✅ **MAIS** les données dans les volumes persistent

**Donc si vous supprimez et recréez le container:**
1. Les données utilisateurs sont préservées
2. Vous devez reconfigurer les variables d'environnement
3. Vous devez remonter les volumes

---

## 📞 Support

Si le problème persiste après avoir suivi ce guide:

1. **Capturer les logs:**
   - Container Manager → Container → Journal
   - Copier tout le texte
   - Sauvegarder dans un fichier `.csv` ou `.txt`

2. **Vérifier la configuration:**
   - Container Manager → Container → Action → Modifier
   - Copier toutes les variables d'environnement
   - Vérifier les mappings de ports et volumes

3. **Test dans le navigateur:**
   - F12 → Console
   - Essayer de se connecter
   - Copier les erreurs JS s'il y en a

4. Partagez ces informations pour diagnostic

---

**Version:** 1.0
**Date:** 2025-12-03
**Interface:** Synology DSM Container Manager
**Sans SSH requis**
