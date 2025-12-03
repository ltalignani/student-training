# Guide de Déploiement Docker - Formation Bash & SLURM

**Domain**: student-training.net.mivegec.fr
**Date**: 30 Novembre 2024

## 📋 Vue d'Ensemble

Ce guide explique comment déployer l'application Formation Bash & SLURM avec Docker Compose sur votre serveur NAS ou serveur Linux.

### Architecture

```
Internet → Nginx (80/443) → Application Node.js (3000)
           ↓
       SSL/TLS
       WebSocket
       Reverse Proxy
```

## 🚀 Déploiement Rapide

### Option 1: Certificats Auto-signés (Dev/Test)

```bash
# 1. Générer les certificats auto-signés
cd nginx
./generate-self-signed-cert.sh
cd ..

# 2. Démarrer les services
docker-compose up -d

# 3. Vérifier le statut
docker-compose ps
docker-compose logs -f
```

Accès: https://student-training.net.mivegec.fr
⚠️ Le navigateur affichera un avertissement (certificat auto-signé)

### Option 2: Let's Encrypt (Production)

```bash
# 1. Modifier nginx/conf.d/student-training.conf
# Décommenter les lignes Let's Encrypt (ligne 36-37)
# Commenter les lignes certificats auto-signés (ligne 42-43)

# 2. Modifier docker-compose.yml
# Décommenter le service certbot (lignes 66-74)
# Mettre votre email à la ligne 72

# 3. Obtenir les certificats
docker-compose run --rm certbot

# 4. Démarrer les services
docker-compose up -d

# 5. Configuration du renouvellement automatique (crontab)
0 3 * * * cd /chemin/vers/student-training && docker-compose run --rm certbot renew && docker-compose exec nginx nginx -s reload
```

## 📁 Structure des Fichiers

```
student-training/
├── docker-compose.yml          # Configuration Docker Compose
├── Dockerfile                  # Image de l'application
├── nginx/
│   ├── nginx.conf             # Configuration Nginx principale
│   ├── conf.d/
│   │   └── student-training.conf  # Configuration du site
│   ├── ssl/                   # Certificats SSL/TLS
│   │   ├── self-signed.crt   # Certificat auto-signé (dev)
│   │   ├── self-signed.key   # Clé privée (dev)
│   │   └── live/             # Certificats Let's Encrypt (prod)
│   ├── logs/                  # Logs Nginx
│   ├── cache/                 # Cache Nginx
│   └── generate-self-signed-cert.sh  # Script génération certificats
├── database/                  # Base de données SQLite (persiste)
├── user_terminals/            # Terminaux utilisateurs (persiste)
└── logs/                      # Logs applicatifs (persiste)
```

## 🔧 Configuration Détaillée

### 1. Variables d'Environnement

Créez un fichier `.env` à la racine :

```bash
# .env
SESSION_SECRET=votre-secret-tres-long-et-aleatoire-ici
NODE_ENV=production
PORT=3000
```

Générer un secret sécurisé :
```bash
openssl rand -base64 32
```

### 2. Configuration DNS

Assurez-vous que le domaine pointe vers votre serveur :

```bash
# Vérifier la résolution DNS
nslookup student-training.net.mivegec.fr

# Ou
dig student-training.net.mivegec.fr
```

Le domaine doit pointer vers l'IP publique de votre serveur NAS/Linux.

### 3. Pare-feu

Ouvrir les ports nécessaires :

```bash
# UFW (Ubuntu/Debian)
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# firewalld (CentOS/RHEL)
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload

# iptables
sudo iptables -A INPUT -p tcp --dport 80 -j ACCEPT
sudo iptables -A INPUT -p tcp --dport 443 -j ACCEPT
```

### 4. Configuration Synology NAS

Si vous déployez sur un NAS Synology :

1. **Activer SSH** (Panneau de configuration → Terminal & SNMP)
2. **Installer Docker** via le Centre de paquets
3. **Configurer le reverse proxy** dans Synology (optionnel, peut utiliser nginx directement)
4. **Ouvrir les ports** dans Pare-feu

Chemin typique : `/volume1/docker/student-training/`

## 🔍 Vérification et Tests

### Vérifier que tout fonctionne

```bash
# 1. État des conteneurs
docker-compose ps

# Résultat attendu:
# NAME                    STATUS              PORTS
# bash-slurm-training    Up (healthy)
# bash-training-nginx    Up (healthy)        0.0.0.0:80->80/tcp, 0.0.0.0:443->443/tcp

# 2. Logs en temps réel
docker-compose logs -f

# 3. Test de connectivité
curl -I https://student-training.net.mivegec.fr

# 4. Test WebSocket (important pour les terminaux)
# Ouvrir l'application dans le navigateur et vérifier que le terminal fonctionne
```

### Health Checks

Les services ont des health checks automatiques :

```bash
# Vérifier le statut de santé
docker inspect bash-slurm-training | grep -A 10 Health
docker inspect bash-training-nginx | grep -A 10 Health
```

## 🛠️ Commandes Utiles

### Gestion des Services

```bash
# Démarrer
docker-compose up -d

# Arrêter
docker-compose down

# Redémarrer
docker-compose restart

# Reconstruire l'image
docker-compose build --no-cache
docker-compose up -d

# Voir les logs
docker-compose logs -f nginx
docker-compose logs -f bash-training

# Exécuter une commande dans un conteneur
docker-compose exec bash-training bash
docker-compose exec nginx sh
```

### Maintenance

```bash
# Sauvegarder la base de données
docker-compose exec bash-training cp /app/database/training.db /app/database/training.db.backup
# Ou depuis l'hôte:
cp database/training.db database/training.db.backup

# Nettoyer les logs Nginx
docker-compose exec nginx sh -c "truncate -s 0 /var/log/nginx/*.log"

# Voir l'utilisation des ressources
docker stats

# Nettoyer les images inutilisées
docker system prune -a
```

### Mise à Jour de l'Application

```bash
# 1. Sauvegarder la base de données
cp database/training.db database/training.db.backup

# 2. Arrêter les services
docker-compose down

# 3. Récupérer les nouveaux fichiers (git pull ou autre)
git pull origin master

# 4. Reconstruire et redémarrer
docker-compose build --no-cache
docker-compose up -d

# 5. Vérifier
docker-compose logs -f
```

## 📊 Monitoring et Logs

### Logs Nginx

```bash
# Logs d'accès
tail -f nginx/logs/access.log

# Logs d'erreur
tail -f nginx/logs/error.log

# Logs spécifiques à student-training
tail -f nginx/logs/student-training-access.log
tail -f nginx/logs/student-training-error.log
```

### Logs de l'Application

```bash
# Logs Docker Compose
docker-compose logs -f bash-training

# Logs de l'application (si configurés)
tail -f logs/app.log
```

### Statistiques

```bash
# Ressources utilisées
docker stats bash-slurm-training bash-training-nginx

# Espace disque
du -sh database/ user_terminals/ nginx/logs/

# Nombre de connexions actives
docker-compose exec nginx sh -c "netstat -an | grep ESTABLISHED | wc -l"
```

## 🔒 Sécurité

### Checklist de Sécurité

- [ ] ✅ Certificats SSL/TLS valides (Let's Encrypt en production)
- [ ] ✅ Secret de session changé (variable SESSION_SECRET)
- [ ] ✅ Pare-feu configuré (ports 80/443 seulement)
- [ ] ✅ HTTPS forcé (redirection HTTP → HTTPS)
- [ ] ✅ Headers de sécurité configurés (HSTS, X-Frame-Options, etc.)
- [ ] ✅ Sauvegardes régulières de la base de données
- [ ] ✅ Mise à jour régulière des images Docker
- [ ] ✅ Logs surveillés pour activités suspectes

### Durcissement

```bash
# 1. Limiter les ressources par conteneur (docker-compose.yml)
services:
  bash-training:
    deploy:
      resources:
        limits:
          cpus: '2'
          memory: 2G
        reservations:
          cpus: '1'
          memory: 1G

# 2. Utiliser des secrets Docker pour les variables sensibles
# 3. Activer SELinux/AppArmor si disponible
# 4. Configurer fail2ban pour bloquer les tentatives de force brute
```

## ❌ Résolution de Problèmes

### Le terminal ne fonctionne pas

**Symptôme**: Terminal s'affiche mais ne répond pas

**Solutions**:
```bash
# 1. Vérifier que WebSocket passe par nginx
docker-compose logs nginx | grep websocket

# 2. Vérifier les timeouts WebSocket dans nginx/conf.d/student-training.conf
# Les timeouts doivent être longs (7d)

# 3. Redémarrer les services
docker-compose restart
```

### Erreur 502 Bad Gateway

**Symptôme**: Nginx renvoie une erreur 502

**Solutions**:
```bash
# 1. Vérifier que l'app Node.js est démarrée
docker-compose ps bash-training

# 2. Vérifier les logs
docker-compose logs bash-training

# 3. Vérifier la connectivité réseau
docker-compose exec nginx ping bash-training
```

### Certificats SSL expirés

**Symptôme**: Erreur de certificat dans le navigateur

**Solutions**:
```bash
# 1. Renouveler avec Let's Encrypt
docker-compose run --rm certbot renew

# 2. Recharger Nginx
docker-compose exec nginx nginx -s reload

# 3. Ou régénérer les certificats auto-signés
cd nginx
./generate-self-signed-cert.sh
cd ..
docker-compose restart nginx
```

### Base de données corrompue

**Symptôme**: Erreurs SQLite dans les logs

**Solutions**:
```bash
# 1. Restaurer depuis la sauvegarde
docker-compose down
cp database/training.db.backup database/training.db
docker-compose up -d

# 2. Ou réinitialiser (PERTE DE DONNÉES!)
docker-compose down
rm database/training.db
docker-compose up -d
# La base sera recréée au démarrage
```

## 📝 Notes Importantes

### WebSocket et Terminaux

L'application utilise **WebSocket** pour les terminaux interactifs (xterm.js). La configuration Nginx est **cruciale** :
- Timeouts longs (7 jours pour les sessions persistantes)
- Headers `Upgrade` et `Connection` correctement configurés
- Buffering désactivé pour WebSocket

### Persistance des Données

Les données persistantes sont stockées dans :
- `./database/` - Base de données SQLite
- `./user_terminals/` - Environnements utilisateurs
- `./nginx/ssl/` - Certificats SSL
- `./nginx/logs/` - Logs Nginx

**IMPORTANT**: Sauvegardez régulièrement ces répertoires !

### Performances

Pour 50 étudiants simultanés :
- **CPU**: 2-4 cœurs recommandés
- **RAM**: 2-4 GB recommandés
- **Disque**: 10 GB minimum (croît avec les terminaux utilisateurs)
- **Réseau**: 10 Mbps minimum

## 🎯 Prochaines Étapes

1. **Tester localement** avec certificats auto-signés
2. **Configurer DNS** pour pointer vers votre serveur
3. **Obtenir certificats Let's Encrypt** pour production
4. **Configurer sauvegardes** automatiques
5. **Monitorer** les logs et performances
6. **Former les utilisateurs** (étudiants et instructeurs)

## 🔗 Liens Utiles

- [Documentation principale](DOCUMENTATION.md)
- [Guide de déploiement classique](docs/DEPLOYMENT_GUIDE.md)
- [Guide Synology NAS](docs/DOCKER_SYNOLOGY_GUIDE.md)
- [Historique du développement](logs/)

---

**Déploiement préparé le**: 30 Novembre 2024
**Domain**: student-training.net.mivegec.fr
**Serveur**: NAS MIVEGEC / Serveur Linux
