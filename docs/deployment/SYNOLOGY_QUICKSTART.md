# Déploiement Rapide sur Synology NAS

**Domain**: student-training.net.mivegec.fr

## 🚀 Installation en 5 Minutes

### Étape 1 : Préparer les Fichiers (2 min)

1. **Transférer le projet sur le NAS** via File Station :
   ```
   /volume1/docker/student-training/
   ```

2. **Créer le fichier .env** :
   - Copier `.env.example` en `.env`
   - Générer un SESSION_SECRET :
     ```bash
     ssh admin@votre-nas.local "openssl rand -base64 32"
     ```
   - Éditer `.env` et remplacer `CHANGEZ_CETTE_VALEUR...` par le secret généré

### Étape 2 : Container Manager (1 min)

1. Ouvrir **Container Manager**
2. **Projet** → **Créer**
3. Nom : `student-training`
4. Chemin : `/docker/student-training`
5. **Suivant** → Attendre le build → **Terminer**

### Étape 3 : Reverse Proxy (2 min)

1. **Panneau de configuration** → **Portail d'application** → **Reverse Proxy** → **Créer**

**Configuration** :

| Source (HTTPS) | Destination (HTTP) |
|----------------|-------------------|
| Protocol: HTTPS | Protocol: HTTP |
| Hostname: student-training.net.mivegec.fr | Hostname: localhost |
| Port: 443 | Port: 3000 |

2. **Onglet WebSocket** : ✅ Activer
3. **OK**

### Étape 4 : Certificat SSL (optionnel)

Si pas encore fait :
1. **Panneau de configuration** → **Sécurité** → **Certificat** → **Ajouter**
2. **Let's Encrypt** → Domain: `student-training.net.mivegec.fr`

### Étape 5 : Créer un Compte Admin (1 min)

**Option A : Via LDAP (Recommandé)** ✅

1. **Panneau de configuration** → **Utilisateur** → **Groupe**
2. Créer groupe `instructors` (si nécessaire)
3. Ajouter votre utilisateur au groupe
4. Se connecter à l'application avec identifiants LDAP → Rôle admin automatique

**Option B : Via Container Manager Terminal**

1. Créer compte via l'interface web
2. **Container Manager** → Conteneur `bash-slurm-training` → **Détails** → **Terminal** → **Créer**
3. Exécuter :
   ```bash
   sqlite3 /app/database/training.db
   UPDATE users SET role = 'admin' WHERE username = 'votre_username';
   .quit
   ```

### Étape 6 : Test ✅

Ouvrir : https://student-training.net.mivegec.fr

**Dashboard instructeur** : https://student-training.net.mivegec.fr/admin.html

---

## 📚 Documentation Complète

Pour plus de détails, voir [SYNOLOGY_DEPLOYMENT.md](SYNOLOGY_DEPLOYMENT.md)

## ⚠️ Important

- **SESSION_SECRET** : OBLIGATOIRE à changer dans `.env`
- **WebSocket** : OBLIGATOIRE à activer dans Reverse Proxy
- **HTTPS** : Le reverse proxy Synology gère le SSL/TLS

## 🔧 Commandes Utiles

```bash
# Voir les logs du conteneur
docker logs -f bash-slurm-training

# Redémarrer le conteneur
docker restart bash-slurm-training

# Sauvegarder la base de données
cp /volume1/docker/student-training/database/training.db \
   /volume1/docker/student-training/database/training.db.backup
```

## ❌ Problèmes Courants

| Problème | Solution |
|----------|----------|
| Terminal ne fonctionne pas | Activer WebSocket dans Reverse Proxy |
| "Invalid session" | Vérifier SESSION_SECRET dans .env |
| Port 3000 occupé | Changer le port dans docker-compose.yml |

---

**Support** : Voir documentation complète dans `SYNOLOGY_DEPLOYMENT.md`
