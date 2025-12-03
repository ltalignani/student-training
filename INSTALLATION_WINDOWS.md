# Installation sur Windows (WSL2)

## ⚠️ Important

Ce projet utilise des **modules natifs Node.js** qui nécessitent une compilation. Sur Windows, il y a **2 options** :

---

## ✅ Option 1 : Docker (RECOMMANDÉ - Le plus simple)

> **Note :** Cette méthode utilise `docker-compose.yml` (le fichier standard). Le fichier `docker-compose.test.yml` est réservé pour les tests sur Synology.

### Prérequis

1. **Installer Docker Desktop pour Windows**
   - Télécharger : https://www.docker.com/products/docker-desktop/
   - Installer et redémarrer
   - Dans Docker Desktop → Settings → General tab → Use WSL 2 based engine
   - Select Apply
   - Now docker commands work from Windows using the new WSL 2 engine.

### Installation

1. **Ouvrir PowerShell ou Terminal Windows**

2. **Naviguer vers le dossier du projet**
   ```powershell
   cd chemin\vers\student-training
   ```

3. **Démarrer avec Docker**

   ```powershell
   docker-compose up -d
   ```

4. **Attendre le démarrage** (première fois : 2-3 minutes)

   ```powershell
   docker-compose logs -f
   ```

   Attendez de voir : `Server running on http://localhost:3000`

5. **Accéder à l'application**
   - Ouvrir un navigateur
   - Aller sur : `http://localhost:3000`

6. **Créer un compte et commencer !**

### Commandes utiles

```powershell
# Arrêter l'application
docker-compose down

# Voir les logs
docker-compose logs -f

# Redémarrer
docker-compose restart
```

---

## Option 2 : WSL2 + Installation native (Avancé)

### Prérequis

1. **WSL2 installé avec Ubuntu**
   ```powershell
   # Dans PowerShell (admin)
   wsl --install
   # Redémarrer Windows
   ```

2. **Node.js installé dans WSL2**
   ```bash
   # Dans WSL2 (Ubuntu)
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Outils de compilation**
   ```bash
   sudo apt-get update
   sudo apt-get install -y build-essential python3 make g++
   ```

### Installation

1. **Ouvrir WSL2**
   - Chercher "Ubuntu" dans le menu Windows
   - Ou dans PowerShell : `wsl`

2. **⚠️ IMPORTANT : Copier le projet dans WSL2 (PAS sur /mnt/c/)**
   ```bash
   # Dans WSL2
   cd ~
   # Copier le dossier student-training ici
   # LE PROJET DOIT ÊTRE DANS /home/username/, PAS /mnt/c/...
   ```

3. **Naviguer vers le projet**
   ```bash
   cd ~/student-training
   ```

4. **Nettoyer les anciens modules (si présents)**
   ```bash
   rm -rf node_modules package-lock.json
   ```

5. **Installer les dépendances**
   ```bash
   npm install
   ```

   **Note :** Cette étape peut prendre 5-10 minutes car les modules natifs sont compilés.

6. **Initialiser la base de données**
   ```bash
   npm run init-db
   ```

7. **Lancer l'application**
   ```bash
   npm start
   ```

8. **Accéder depuis Windows**
   - Ouvrir un navigateur Windows
   - Aller sur : `http://localhost:3000`

### Résolution de problèmes WSL2

**Problème : Erreur de compilation node-pty/bcrypt/sqlite3**
```bash
# Installer les dépendances manquantes
sudo apt-get install -y libsqlite3-dev python3-dev

# Réinstaller
npm install
```

**Problème : "Cannot find module"**
```bash
# Supprimer et réinstaller
rm -rf node_modules package-lock.json
npm install
```

**Problème : Permission denied**
```bash
# Vérifier que vous êtes dans votre home WSL2
pwd
# Doit afficher : /home/votre_nom/student-training
# Si vous êtes dans /mnt/c/..., déplacez le projet dans ~
```

---

## 🎯 Quelle option choisir ?

| Critère | Docker | WSL2 Native |
|---------|--------|-------------|
| **Facilité** | ⭐⭐⭐⭐⭐ Très facile | ⭐⭐⭐ Moyen |
| **Rapidité** | ⭐⭐⭐⭐ Rapide | ⭐⭐⭐ Moyen (compilation) |
| **Fiabilité** | ⭐⭐⭐⭐⭐ Très fiable | ⭐⭐⭐⭐ Fiable si bien configuré |
| **Maintenance** | ⭐⭐⭐⭐⭐ Facile | ⭐⭐⭐ Nécessite mises à jour |

**Recommandation : Utilisez Docker si possible !**

---

## 📝 Créer un compte

1. Aller sur `http://localhost:3000`
2. Cliquer sur **"Inscription"**
3. Remplir :
   - Nom d'utilisateur
   - Email
   - Mot de passe
4. Cliquer **"S'inscrire"**
5. Se connecter avec vos identifiants

---

## 🆘 Problèmes ?

### L'application ne démarre pas

1. **Vérifier que le port 3000 est libre**
   ```powershell
   netstat -ano | findstr :3000
   ```

2. **Si Docker : Vérifier que Docker Desktop fonctionne**
   - Ouvrir Docker Desktop
   - Vérifier qu'il est démarré (icône verte)

3. **Si WSL2 : Vérifier les logs**
   ```bash
   npm start
   # Copier les erreurs si elles apparaissent
   ```

### Les boutons ne fonctionnent pas (connexion/inscription)

- Vérifier la console du navigateur (F12)
- Recharger la page (Ctrl+F5)
- Vérifier que vous utilisez `http://localhost:3000` (pas une autre URL)

### Autres problèmes

Créer une issue sur le dépôt avec :
- Système d'exploitation (Windows 10/11)
- Méthode utilisée (Docker ou WSL2)
- Message d'erreur complet
- Capture d'écran si possible

---

## 📚 Ressources

- **Documentation Docker :** https://docs.docker.com/desktop/windows/wsl/
- **Documentation WSL2 :** https://learn.microsoft.com/fr-fr/windows/wsl/
- **Node.js sur WSL2 :** https://learn.microsoft.com/fr-fr/windows/dev-environment/javascript/nodejs-on-wsl

---

**Bon apprentissage ! 🚀**
