# Guide de Build Docker - Formation Bash & SLURM

**Date** : 30 Novembre 2024
**Base** : Debian (node:18-slim)

## 🚀 Build Rapide

```bash
# Méthode 1 : Docker direct
docker build -t bash-training .

# Méthode 2 : Script de build
./docker-build.sh

# Méthode 3 : Docker Compose
docker-compose build
```

**Temps de build** : 3-5 minutes

## 📋 Prérequis

- Docker installé
- Connexion internet (pour télécharger les packages)
- ~2 GB d'espace disque libre

## 🔧 Options de Build

### Build Standard

```bash
./docker-build.sh build
# ou simplement
./docker-build.sh
```

### Rebuild Sans Cache

Utile si vous avez des problèmes :

```bash
./docker-build.sh rebuild
```

### Nettoyer les Anciennes Images

```bash
./docker-build.sh clean
```

## 📦 Ce qui est Installé

### Image de Base

`node:18-slim` (Debian) - ~120 MB

### Packages Système

```bash
apt-get install -y \
    bash \
    python3 \
    make \
    g++ \
    gcc \
    sqlite3 \
    libsqlite3-dev \
    git \
    wget \
    ca-certificates
```

### Modules Node.js

Tous les modules dans `package.json` :
- `express` - Serveur web
- `sqlite3` - Base de données ⚙️ (compilation native)
- `node-pty` - Terminal émulation ⚙️ (compilation native)
- `bcrypt` - Hachage mots de passe ⚙️ (compilation native)
- `ws` - WebSocket
- `ldapjs` - Authentification LDAP
- Et autres...

⚙️ = Module natif compilé pendant le build

## 🎯 Résultat

**Image finale** :
- Taille : ~650 MB
- Inclut : Application + Base de données initialisée + Tous les modules
- Prête pour production

## 🧪 Tester le Build

### Test Rapide

```bash
# Démarrer le container
docker run -d -p 3000:3000 --name test bash-training

# Vérifier les logs
docker logs test

# Tester l'application
curl http://localhost:3000

# Nettoyer
docker stop test && docker rm test
```

### Test Complet

```bash
./test-docker-build.sh
```

## 🐳 Déploiement Synology

### Via Container Manager (GUI)

1. **Container Manager** → **Projet** → **Créer**
2. **Nom** : `student-training`
3. **Chemin** : `/docker/student-training`
4. Cliquer **Créer**
5. Attendre le build (3-5 minutes)
6. ✅ Terminé !

### Via docker-compose

```bash
# Sur le NAS via SSH
cd /volume1/docker/student-training
docker-compose up -d --build
```

## ❌ Résolution de Problèmes

### Erreur : "Cannot connect to Docker daemon"

**Solution** : Démarrez Docker
```bash
# macOS
open -a Docker

# Linux
sudo systemctl start docker
```

### Erreur : npm install échoue

**Solution** : Rebuild sans cache
```bash
./docker-build.sh rebuild
```

### Erreur : "No space left on device"

**Solution** : Libérez de l'espace
```bash
# Supprimer les images inutilisées
docker system prune -a

# Vérifier l'espace
docker system df
```

### Erreur de compilation d'un module natif

**Cause** : Package système manquant

**Solution** : Vérifiez que le Dockerfile contient tous les packages requis. Le Dockerfile actuel (Debian) contient déjà tout ce qui est nécessaire.

## 📊 Comparaison Alpine vs Debian

**Pourquoi Debian ?**

| Aspect | Alpine | Debian (Utilisé) |
|--------|--------|------------------|
| Taille base | 5 MB | 120 MB |
| Taille finale | ~500 MB | ~650 MB |
| **Build time** | 5-10 min | **3-5 min** ✅ |
| **Fiabilité** | Moyenne | **Excellente** ✅ |
| **Modules natifs** | Complexe | **Simple** ✅ |
| **Problèmes** | Fréquents | **Rares** ✅ |

**Conclusion** : +150 MB négligeables pour beaucoup moins de problèmes.

## 🔍 Inspecter l'Image

### Voir les Détails

```bash
# Taille de l'image
docker images bash-training

# Historique des layers
docker history bash-training

# Inspecter la configuration
docker inspect bash-training
```

### Explorer le Container

```bash
# Lancer un shell
docker run -it bash-training sh

# Dans le container
ls -la /app
node -v
npm list --depth=0
```

## 📝 Variables d'Environnement

Ces variables sont définies dans le Dockerfile :

```dockerfile
ENV NODE_ENV=production
ENV PORT=3000
```

Pour les surcharger :

```bash
docker run -e NODE_ENV=development -e PORT=8080 bash-training
```

Ou dans `docker-compose.yml` (déjà configuré).

## 🔐 Sécurité

### Bonnes Pratiques Appliquées

✅ Nettoyage du cache apt : `rm -rf /var/lib/apt/lists/*`
✅ Image slim (minimale)
✅ Variables d'environnement pour la config
✅ Healthcheck intégré
✅ Utilisateur non-root (à venir si besoin)

## 📚 Fichiers Docker

```
Dockerfile              ← Unique fichier Docker (Debian)
docker-compose.yml      ← Configuration multi-container
docker-build.sh         ← Script de build simplifié
test-docker-build.sh    ← Tests automatiques
.dockerignore           ← Fichiers exclus du build
```

## ✅ Checklist Avant Déploiement

- [ ] Docker installé et démarré
- [ ] Fichier `.env` créé avec `SESSION_SECRET`
- [ ] Build réussi sans erreurs
- [ ] Tests passent (`./test-docker-build.sh`)
- [ ] Application accessible sur port 3000
- [ ] Modules natifs fonctionnent (node-pty, sqlite3, bcrypt)
- [ ] Base de données initialisée (240 exercices)

## 🎯 Commandes Essentielles

```bash
# Build
docker build -t bash-training .

# Run
docker run -d -p 3000:3000 bash-training

# Logs
docker logs -f bash-training

# Stop
docker stop bash-training

# Remove
docker rm bash-training

# Rebuild complet
docker build --no-cache -t bash-training .
```

---

**Base** : Debian (node:18-slim)
**Modules natifs** : Compilés automatiquement
**Prêt pour production** : ✅ Oui
