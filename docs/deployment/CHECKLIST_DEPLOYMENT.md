# Checklist de Déploiement - student-training.net.mivegec.fr

**Date**: 30 Novembre 2024
**Plateforme**: Synology NAS avec Container Manager
**Durée estimée**: 10-15 minutes

## ✅ Pré-Déploiement (5 min)

### 1. Préparer le DNS

- [ ] Configurer le DNS : `student-training.net.mivegec.fr` → IP du NAS
- [ ] Vérifier la résolution :
  ```bash
  nslookup student-training.net.mivegec.fr
  ```

### 2. Préparer le Pare-feu

- [ ] Ouvrir les ports sur le routeur :
  - Port 443 (HTTPS) → IP_NAS:443
  - Port 80 (HTTP, pour Let's Encrypt) → IP_NAS:80

- [ ] Configurer le pare-feu Synology :
  ```
  Panneau de configuration → Sécurité → Pare-feu
  Autoriser : Ports 80, 443
  ```

### 3. Préparer les Fichiers

- [ ] Transférer le projet sur le NAS :
  ```
  Destination : /volume1/docker/student-training/
  ```

- [ ] Vérifier la structure :
  ```bash
  ls -la /volume1/docker/student-training/
  # Doit contenir : docker-compose.yml, Dockerfile, package.json, etc.
  ```

## 🔐 Configuration Sécurité (2 min)

### 4. Générer SESSION_SECRET

- [ ] Se connecter en SSH au NAS :
  ```bash
  ssh admin@votre-nas.local
  ```

- [ ] Générer un secret sécurisé :
  ```bash
  openssl rand -base64 32
  ```

- [ ] Copier le résultat (ex: `xK3mP9vL2wQ5nR8tY6uH1jZ4cV7bN0sA9dF6gM3hE2i=`)

### 5. Créer le Fichier .env

- [ ] Créer `/volume1/docker/student-training/.env` :
  ```bash
  cd /volume1/docker/student-training/
  cat > .env << 'EOF'
  NODE_ENV=production
  PORT=3000
  SESSION_SECRET=COLLER_LE_SECRET_GENERE_ICI
  BASE_URL=https://student-training.net.mivegec.fr
  TRUST_PROXY=true
  EOF
  ```

- [ ] Remplacer `COLLER_LE_SECRET_GENERE_ICI` par le secret généré

- [ ] Vérifier le fichier :
  ```bash
  cat .env
  # SESSION_SECRET doit être une longue chaîne aléatoire
  ```

## 🐳 Déploiement Container (3 min)

### 6. Container Manager

- [ ] Ouvrir **Container Manager**
- [ ] Cliquer sur **Projet** → **Créer**
- [ ] Configuration :
  - **Nom** : `student-training`
  - **Chemin** : `/docker/student-training`
  - **Source** : Créer docker-compose.yml
- [ ] Cliquer sur **Suivant**
- [ ] Attendre le build (5-10 minutes) ⏳
- [ ] Vérifier le statut : `En cours d'exécution` (vert) ✅

### 7. Vérifier les Logs

- [ ] Container Manager → Conteneur → `bash-slurm-training`
- [ ] Cliquer sur **Détails** → **Journal**
- [ ] Vérifier les messages :
  ```
  ✅ Server running on port 3000
  ✅ Database initialized successfully
  ❌ Pas d'erreurs rouges
  ```

## 🔒 Configuration SSL/HTTPS (3 min)

### 8. Obtenir Certificat Let's Encrypt

- [ ] Ouvrir **Panneau de configuration** → **Sécurité** → **Certificat**
- [ ] Cliquer sur **Ajouter** → **Ajouter un nouveau certificat**
- [ ] Sélectionner **Obtenir un certificat auprès de Let's Encrypt**
- [ ] Remplir :
  - **Nom de domaine** : `student-training.net.mivegec.fr`
  - **Email** : `votre-email@mivegec.fr`
  - Cocher : **Définir comme certificat par défaut** (optionnel)
- [ ] Cliquer sur **OK**
- [ ] Attendre l'obtention du certificat (1-2 minutes) ⏳
- [ ] Vérifier : Statut **Valide** ✅

### 9. Configurer le Reverse Proxy

- [ ] Ouvrir **Panneau de configuration** → **Portail d'application** → **Reverse Proxy**
- [ ] Cliquer sur **Créer**

**Onglet Général** :
- [ ] **Nom de la règle** : `Student Training`
- [ ] **Source** :
  - Protocol : `HTTPS`
  - Hostname : `student-training.net.mivegec.fr`
  - Port : `443`
- [ ] **Destination** :
  - Protocol : `HTTP`
  - Hostname : `localhost`
  - Port : `3000`

**Onglet En-têtes personnalisés** :
- [ ] Cliquer sur **Créer** et ajouter :

| Nom | Valeur |
|-----|--------|
| `X-Forwarded-Proto` | `https` |
| `X-Forwarded-For` | `$proxy_add_x_forwarded_for` |
| `X-Real-IP` | `$remote_addr` |
| `Host` | `$host` |

**Onglet WebSocket** :
- [ ] ✅ **Cocher : Activer WebSocket**

⚠️ **CRITIQUE** : Sans WebSocket, les terminaux ne fonctionneront pas !

- [ ] Cliquer sur **OK**

### 10. Assigner le Certificat

- [ ] **Panneau de configuration** → **Sécurité** → **Certificat** → **Configurer**
- [ ] Trouver `student-training.net.mivegec.fr` dans la liste
- [ ] Assigner le certificat Let's Encrypt
- [ ] Cliquer sur **OK**

## ✅ Tests et Vérification (2 min)

### 11. Test de Connectivité

- [ ] Ouvrir un navigateur (mode privé recommandé)
- [ ] Aller sur : `http://student-training.net.mivegec.fr`
  - **Attendu** : Redirection automatique vers HTTPS ✅
- [ ] Vérifier : `https://student-training.net.mivegec.fr`
  - **Attendu** : Page de connexion s'affiche ✅
  - **Attendu** : Cadenas vert (certificat valide) 🔒 ✅

### 12. Test de l'Application

- [ ] **Créer un compte** :
  - Nom d'utilisateur : `test`
  - Email : `test@example.com`
  - Mot de passe : `Test123!`
  - **Attendu** : Compte créé avec succès ✅

- [ ] **Se connecter** :
  - **Attendu** : Dashboard étudiant s'affiche ✅

- [ ] **Tester le terminal** :
  - Ouvrir **Semaine 1**
  - Cliquer sur un exercice
  - **Attendu** : Terminal s'affiche ✅
  - Taper : `pwd`
  - **Attendu** : Terminal répond avec le chemin ✅

- [ ] **Tester une validation** :
  - Exercice 1 : Taper `pwd`
  - Cliquer sur **Valider**
  - **Attendu** : "Bravo ! Réponse correcte" ✅

### 13. Vérifier les Logs

- [ ] Container Manager → `bash-slurm-training` → Journal
- [ ] Vérifier les connexions :
  ```
  ✅ WebSocket connection established
  ✅ Terminal created for user 1
  ✅ Exercise validated successfully
  ```

## 🔄 Configuration Maintenance (2 min)

### 14. Sauvegardes Automatiques

- [ ] **Panneau de configuration** → **Planificateur de tâches** → **Créer**
- [ ] **Tâche planifiée** → **Script défini par l'utilisateur**
- [ ] Configuration :
  - **Nom** : `Sauvegarde Student Training`
  - **Utilisateur** : `root`
  - **Planification** : Quotidienne à **02:00**
  - **Script** :

```bash
#!/bin/bash
BACKUP_DIR="/volume1/backups/student-training"
SOURCE_DIR="/volume1/docker/student-training"
DATE=$(date +%Y-%m-%d_%H-%M-%S)

mkdir -p "$BACKUP_DIR"
cp "$SOURCE_DIR/database/training.db" "$BACKUP_DIR/training_${DATE}.db"
find "$BACKUP_DIR" -name "training_*.db" -mtime +7 -delete

echo "Sauvegarde terminée : $DATE"
```

- [ ] Cliquer sur **OK**

### 15. Test de Sauvegarde

- [ ] Exécuter manuellement la tâche
- [ ] Vérifier : `/volume1/backups/student-training/training_*.db` existe ✅

## 📊 Monitoring (Optionnel)

### 16. Configurer le Monitoring

- [ ] **Resource Monitor** → Vérifier utilisation :
  - CPU : ~5-10%
  - RAM : ~200-500 MB
  - Réseau : Variable

- [ ] **Log Center** → Configurer alertes :
  - Erreurs critiques du conteneur
  - Utilisation disque > 80%

## 🎓 Formation Utilisateurs

### 17. Créer Comptes Administrateurs

**Option A : Via LDAP (Recommandé)** ✅

Si l'authentification LDAP est activée :
- [ ] **Panneau de configuration** → **Utilisateur** → **Groupe**
- [ ] Créer groupe `instructors` (si nécessaire)
- [ ] Ajouter les instructeurs au groupe
- [ ] Les instructeurs se connectent avec identifiants LDAP → Rôle admin automatique
- [ ] Vérifier : Accès à `/admin.html` fonctionne

**Option B : Via Container Manager Terminal (GUI)**

Si LDAP n'est pas activé :
- [ ] Créer compte utilisateur via l'interface web
- [ ] **Container Manager** → Conteneur `bash-slurm-training` → **Détails** → **Terminal** → **Créer**
- [ ] Sélectionner **Lancer avec la commande suivante** : `/bin/sh`
- [ ] Exécuter dans le terminal :
  ```bash
  sqlite3 /app/database/training.db
  UPDATE users SET role = 'admin' WHERE username = 'instructeur';
  .quit
  ```
- [ ] Se déconnecter et reconnecter
- [ ] Vérifier : L'instructeur peut accéder à `/admin.html`

**Option C : Via SSH (Optionnel)**

Si accès SSH disponible :
- [ ] SSH vers le NAS : `ssh admin@votre-nas.local`
- [ ] Exécuter :
  ```bash
  docker exec -it bash-slurm-training sqlite3 /app/database/training.db
  UPDATE users SET role = 'admin' WHERE username = 'instructeur';
  .quit
  ```
- [ ] Vérifier : L'instructeur peut accéder à `/admin.html`

### 18. Documentation Utilisateurs

- [ ] Partager les liens :
  - **Étudiants** : https://student-training.net.mivegec.fr
  - **Instructeurs** : https://student-training.net.mivegec.fr/admin.html

- [ ] Instructions de connexion :
  ```
  1. Créer un compte avec email @mivegec.fr
  2. Se connecter
  3. Suivre les exercices semaine par semaine
  ```

## 📝 Documentation

### 19. Finaliser la Documentation

- [ ] Vérifier tous les guides sont accessibles :
  - README.md
  - SYNOLOGY_QUICKSTART.md
  - SYNOLOGY_DEPLOYMENT.md
  - DOCUMENTATION.md

- [ ] Créer un document pour les étudiants (optionnel)

## ✅ Checklist Finale

### Sécurité
- [ ] ✅ SESSION_SECRET changé (pas la valeur par défaut)
- [ ] ✅ Certificat SSL Let's Encrypt valide
- [ ] ✅ HTTPS forcé (redirection HTTP → HTTPS)
- [ ] ✅ Cookies sécurisés (secure, httpOnly, sameSite)
- [ ] ✅ Pare-feu configuré (ports 80/443)

### Fonctionnalités
- [ ] ✅ Inscription fonctionne
- [ ] ✅ Connexion fonctionne
- [ ] ✅ Terminal interactif fonctionne
- [ ] ✅ Validation exercices fonctionne
- [ ] ✅ Dashboard instructeur accessible

### Infrastructure
- [ ] ✅ Container en cours d'exécution
- [ ] ✅ Reverse Proxy configuré
- [ ] ✅ WebSocket activé
- [ ] ✅ DNS résolu correctement
- [ ] ✅ Certificat assigné au domaine

### Maintenance
- [ ] ✅ Sauvegardes automatiques configurées
- [ ] ✅ Logs surveillés
- [ ] ✅ Monitoring activé

## 🎯 URLs de Vérification

| Service | URL | Statut Attendu |
|---------|-----|----------------|
| Application | https://student-training.net.mivegec.fr | 200 OK |
| Admin | https://student-training.net.mivegec.fr/admin.html | 200 OK (après login admin) |
| API | https://student-training.net.mivegec.fr/api/weeks | 401 (sans auth) |
| HTTP → HTTPS | http://student-training.net.mivegec.fr | 301 Redirect |

## 📞 Support

En cas de problème :

1. **Vérifier les logs** :
   ```bash
   docker logs bash-slurm-training
   ```

2. **Consulter la documentation** :
   - [SYNOLOGY_DEPLOYMENT.md](SYNOLOGY_DEPLOYMENT.md) - Section "Résolution de problèmes"

3. **Problèmes courants** :
   - Terminal ne fonctionne pas → Vérifier WebSocket activé
   - "Invalid session" → Vérifier SESSION_SECRET dans .env
   - Erreur 502 → Vérifier conteneur en cours d'exécution

## 🎉 Déploiement Terminé !

Félicitations ! L'application Formation Bash & SLURM est maintenant déployée et accessible à :

**https://student-training.net.mivegec.fr**

### Prochaines Étapes

1. Former les instructeurs sur l'interface admin
2. Inviter les étudiants à créer leurs comptes
3. Surveiller l'utilisation et les performances
4. Recueillir les retours utilisateurs

---

**Date** : 30 Novembre 2024
**Déploiement** : Synology NAS MIVEGEC
**Status** : ✅ Production Ready
