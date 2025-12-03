# Guides de Déploiement

**Domain**: student-training.net.mivegec.fr

Ce répertoire contient tous les guides de déploiement de l'application Formation Bash & SLURM.

## 🎯 Choisir le Bon Guide

### Déploiement sur Synology NAS (Recommandé MIVEGEC)

**Situation** : Vous avez un NAS Synology avec DSM 7.x et Container Manager

**Guides disponibles** :

1. **[SYNOLOGY_QUICKSTART.md](SYNOLOGY_QUICKSTART.md)** ⚡
   - Installation rapide en **5 minutes**
   - Instructions étape par étape
   - Interface graphique Container Manager
   - **Commencez ici si vous débutez**

2. **[SYNOLOGY_DEPLOYMENT.md](SYNOLOGY_DEPLOYMENT.md)** 📚
   - Guide complet et détaillé
   - Toutes les configurations expliquées
   - Résolution de problèmes
   - Maintenance et monitoring
   - **Référence complète**

3. **[CHECKLIST_DEPLOYMENT.md](CHECKLIST_DEPLOYMENT.md)** ✅
   - Checklist avec 19 étapes numérotées
   - Cochez chaque étape accomplie
   - Vérifications de sécurité
   - Tests de validation
   - **Pour un déploiement méthodique**

### Déploiement sur Serveur Linux Standard

**Situation** : Vous avez un serveur Linux (Ubuntu, Debian, CentOS, etc.)

**Guide disponible** :

4. **[DOCKER_DEPLOYMENT.md](DOCKER_DEPLOYMENT.md)** 🐳
   - Configuration Docker Compose
   - Nginx comme reverse proxy
   - SSL/TLS avec Let's Encrypt ou auto-signé
   - Script d'installation automatisé
   - **Pour serveurs Linux classiques**

## 🚀 Démarrage Rapide

### Pour Synology NAS

```bash
# 1. Transférer les fichiers sur le NAS
/volume1/docker/student-training/

# 2. Créer .env avec SESSION_SECRET
ssh admin@nas "cd /volume1/docker/student-training && openssl rand -base64 32"

# 3. Suivre SYNOLOGY_QUICKSTART.md
```

**Durée** : 5-10 minutes

### Pour Serveur Linux

```bash
# 1. Cloner le projet
git clone <url>
cd student-training

# 2. Lancer le script d'installation
chmod +x docker-start.sh
./docker-start.sh

# 3. Suivre les instructions interactives
```

**Durée** : 10-15 minutes

## 📋 Comparaison des Options

| Aspect | Synology NAS | Serveur Linux |
|--------|--------------|---------------|
| **Difficulté** | ⭐ Facile | ⭐⭐ Moyenne |
| **Interface** | Graphique (Container Manager) | Ligne de commande |
| **SSL/TLS** | Automatique (Let's Encrypt intégré) | Manuel ou script |
| **Maintenance** | Interface DSM | Scripts bash |
| **Idéal pour** | Environnement MIVEGEC | Serveurs dédiés |

## 🔐 Points Critiques

Quelle que soit l'option choisie :

### SESSION_SECRET (OBLIGATOIRE)

**Générer** :
```bash
openssl rand -base64 32
```

**Créer .env** :
```bash
SESSION_SECRET=votre_secret_genere_ici
NODE_ENV=production
PORT=3000
BASE_URL=https://student-training.net.mivegec.fr
TRUST_PROXY=true
```

### WebSocket (CRITIQUE pour les terminaux)

**Synology** : Activer dans Reverse Proxy → Onglet WebSocket ✅
**Linux** : Configuré automatiquement dans nginx.conf ✅

### HTTPS Obligatoire

**Synology** : Let's Encrypt via DSM
**Linux** : Let's Encrypt via certbot ou certificats auto-signés

## 📚 Documents Associés

- **[../INSTALL.md](../INSTALL.md)** - Installation locale (développement)
- **[../QUICKSTART.md](../QUICKSTART.md)** - Test rapide local
- **[../START_HERE.md](../START_HERE.md)** - Point d'entrée général
- **[../../README.md](../../README.md)** - Vue d'ensemble du projet

## 🆘 Support

En cas de problème :

1. **Consulter la section "Résolution de problèmes"** dans le guide approprié
2. **Vérifier les logs** :
   - Synology : Container Manager → Journal
   - Linux : `docker-compose logs -f`
3. **Vérifier les prérequis** :
   - DNS configuré
   - Ports 80/443 ouverts
   - SESSION_SECRET défini
   - WebSocket activé

## 🎓 Recommandation

**Pour MIVEGEC** : Utilisez le déploiement Synology NAS
- Plus simple à gérer
- Interface graphique
- SSL/TLS automatique
- Déjà disponible dans l'infrastructure

**Commencez avec** : [SYNOLOGY_QUICKSTART.md](SYNOLOGY_QUICKSTART.md) ⚡

---

**Dernière mise à jour** : 30 Novembre 2024
**Domain** : student-training.net.mivegec.fr
