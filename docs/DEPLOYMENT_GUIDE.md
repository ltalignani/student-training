# Guide de Déploiement en Production

## 🚀 Vue d'Ensemble

Ce guide vous aide à déployer le système de formation Bash & SLURM en production.

## Prérequis

- Serveur Linux (Ubuntu 20.04+ recommandé)
- Node.js 14+ et npm
- Nginx (pour reverse proxy)
- Certbot (pour SSL/HTTPS)
- Accès root ou sudo

## 1. Préparation du Serveur

### Mettre à jour le système

```bash
sudo apt update
sudo apt upgrade -y
```

### Installer Node.js

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
sudo apt install -y build-essential
```

### Installer Nginx

```bash
sudo apt install -y nginx
```

### Créer un utilisateur dédié

```bash
sudo adduser --system --group --home /opt/bash-training training
sudo su - training
```

## 2. Installation de l'Application

### Cloner et installer

```bash
cd /opt/bash-training
git clone <votre-repo> .
npm install --production
```

### Configuration

```bash
# Copier et éditer la configuration
cp .env.example .env
nano .env
```

Contenu du `.env`:
```
PORT=3000
NODE_ENV=production
SESSION_SECRET=<générer-un-secret-aléatoire-fort>
DB_PATH=/opt/bash-training/database/training.db
```

### Générer un secret fort

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copiez le résultat dans `SESSION_SECRET`.

### Modifier server.js pour utiliser .env

Ajoutez en haut de `server.js`:
```javascript
require('dotenv').config();
```

Et changez:
```javascript
const PORT = process.env.PORT || 3000;
// ...
secret: process.env.SESSION_SECRET || 'votre-fallback'
```

### Installer dotenv

```bash
npm install dotenv
```

### Initialiser la base de données

```bash
chmod +x scripts/setup.sh
./scripts/setup.sh
```

## 3. Configuration Systemd

### Créer le service

```bash
sudo nano /etc/systemd/system/bash-training.service
```

Contenu:
```ini
[Unit]
Description=Bash & SLURM Training System
After=network.target

[Service]
Type=simple
User=training
WorkingDirectory=/opt/bash-training
Environment="NODE_ENV=production"
ExecStart=/usr/bin/node /opt/bash-training/server.js
Restart=always
RestartSec=10
StandardOutput=syslog
StandardError=syslog
SyslogIdentifier=bash-training

[Install]
WantedBy=multi-user.target
```

### Activer et démarrer

```bash
sudo systemctl daemon-reload
sudo systemctl enable bash-training
sudo systemctl start bash-training
sudo systemctl status bash-training
```

## 4. Configuration Nginx (Reverse Proxy)

### Créer la configuration

```bash
sudo nano /etc/nginx/sites-available/bash-training
```

Contenu:
```nginx
server {
    listen 80;
    server_name votre-domaine.com;

    # Taille max des uploads
    client_max_body_size 10M;

    # Logs
    access_log /var/log/nginx/bash-training-access.log;
    error_log /var/log/nginx/bash-training-error.log;

    # Proxy vers l'application Node.js
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Support WebSocket pour le terminal
    location /ws {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_read_timeout 3600;
        proxy_send_timeout 3600;
    }

    # Fichiers statiques avec cache
    location /css {
        proxy_pass http://localhost:3000/css;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location /js {
        proxy_pass http://localhost:3000/js;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Activer le site

```bash
sudo ln -s /etc/nginx/sites-available/bash-training /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 5. SSL/HTTPS avec Let's Encrypt

### Installer Certbot

```bash
sudo apt install -y certbot python3-certbot-nginx
```

### Obtenir un certificat

```bash
sudo certbot --nginx -d votre-domaine.com
```

Suivez les instructions. Certbot modifiera automatiquement votre config Nginx.

### Renouvellement automatique

```bash
sudo systemctl status certbot.timer
```

Le renouvellement est automatique.

## 6. Sécurité Avancée

### Firewall (UFW)

```bash
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw enable
```

### Fail2ban (Protection brute-force)

```bash
sudo apt install -y fail2ban
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

### Limites de ressources

Éditez `/etc/systemd/system/bash-training.service`:

```ini
[Service]
# Limiter la mémoire
MemoryLimit=1G

# Limiter les processus
LimitNPROC=100

# Limiter les fichiers ouverts
LimitNOFILE=4096
```

Puis:
```bash
sudo systemctl daemon-reload
sudo systemctl restart bash-training
```

## 7. Monitoring

### Logs

```bash
# Logs de l'application
sudo journalctl -u bash-training -f

# Logs Nginx
sudo tail -f /var/log/nginx/bash-training-error.log
sudo tail -f /var/log/nginx/bash-training-access.log
```

### Monitoring basique

Créer un script de monitoring:
```bash
nano /opt/bash-training/scripts/health-check.sh
```

Contenu:
```bash
#!/bin/bash
if ! systemctl is-active --quiet bash-training; then
    echo "Service down, restarting..."
    systemctl restart bash-training
    echo "Service restarted at $(date)" >> /var/log/bash-training-health.log
fi
```

Ajouter au cron:
```bash
sudo crontab -e
```

Ajouter:
```
*/5 * * * * /opt/bash-training/scripts/health-check.sh
```

## 8. Sauvegardes

### Script de sauvegarde

```bash
nano /opt/bash-training/scripts/backup.sh
```

Contenu:
```bash
#!/bin/bash
BACKUP_DIR="/opt/backups/bash-training"
DATE=$(date +%Y%m%d_%H%M%S)
DB_FILE="/opt/bash-training/database/training.db"

mkdir -p $BACKUP_DIR

# Backup base de données
cp $DB_FILE "$BACKUP_DIR/training_$DATE.db"

# Garder seulement les 30 derniers backups
find $BACKUP_DIR -name "training_*.db" -mtime +30 -delete

echo "Backup completed: training_$DATE.db"
```

Rendre exécutable:
```bash
chmod +x /opt/bash-training/scripts/backup.sh
```

Ajouter au cron (tous les jours à 2h):
```bash
sudo crontab -e
0 2 * * * /opt/bash-training/scripts/backup.sh
```

## 9. Optimisations

### PM2 (Alternative à Systemd)

```bash
sudo npm install -g pm2

# Démarrer l'application
pm2 start server.js --name bash-training

# Sauvegarder la config
pm2 save

# Démarrage auto
pm2 startup
```

### Compression Nginx

Ajouter dans `/etc/nginx/sites-available/bash-training`:

```nginx
# Compression
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript
           application/x-javascript application/xml+rss
           application/javascript application/json;
```

## 10. Mise à Jour

### Procédure de mise à jour

```bash
cd /opt/bash-training

# Backup
./scripts/backup.sh

# Récupérer les modifications
git pull

# Mettre à jour les dépendances
npm install --production

# Redémarrer
sudo systemctl restart bash-training
```

## 11. Troubleshooting Production

### Service ne démarre pas

```bash
sudo journalctl -u bash-training -n 50
```

### Erreurs WebSocket

Vérifier la config Nginx (upgrade headers).

### Performance

```bash
# Statistiques Node.js
npm install -g clinic
clinic doctor -- node server.js

# Statistiques système
htop
iotop
```

## 12. Checklist de Déploiement

- [ ] Serveur mis à jour
- [ ] Node.js installé
- [ ] Application installée dans `/opt/bash-training`
- [ ] `.env` configuré avec secret fort
- [ ] Base de données initialisée
- [ ] Service systemd configuré et démarré
- [ ] Nginx configuré et redémarré
- [ ] SSL/HTTPS activé avec Let's Encrypt
- [ ] Firewall configuré
- [ ] Fail2ban installé
- [ ] Sauvegardes automatiques configurées
- [ ] Monitoring basique en place
- [ ] Premier compte admin créé
- [ ] Tests de connexion effectués
- [ ] Tests WebSocket/terminal effectués
- [ ] Documentation d'exploitation préparée

## 13. URLs Importantes

- Application: `https://votre-domaine.com`
- Dashboard admin: `https://votre-domaine.com/admin.html`
- Logs système: `/var/log/nginx/`
- Logs application: `sudo journalctl -u bash-training`
- Base de données: `/opt/bash-training/database/training.db`

## 14. Support Post-Déploiement

### Commandes utiles

```bash
# Redémarrer l'application
sudo systemctl restart bash-training

# Voir les logs en temps réel
sudo journalctl -u bash-training -f

# Vérifier l'état
sudo systemctl status bash-training

# Recharger Nginx
sudo nginx -t && sudo systemctl reload nginx

# Backup manuel
/opt/bash-training/scripts/backup.sh

# Voir les connexions actives
sudo netstat -tlnp | grep :3000
```

---

**Déploiement réussi? N'oubliez pas de:**
1. Créer votre premier compte admin
2. Tester tous les exercices
3. Configurer les sauvegardes
4. Documenter vos procédures spécifiques
