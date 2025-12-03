# Authentification LDAP - Formation Bash & SLURM

**Date**: 30 Novembre 2024
**Objectif**: Permettre l'authentification des étudiants et instructeurs via le serveur LDAP du NAS Synology

## 📋 Vue d'Ensemble

L'application supporte maintenant l'authentification via LDAP, permettant aux membres de l'unité de recherche MIVEGEC de se connecter avec leurs identifiants LDAP existants du NAS Synology.

### Avantages de l'Authentification LDAP

- ✅ **Gestion centralisée** : Un seul annuaire d'utilisateurs pour toute l'unité
- ✅ **Pas de duplication** : Pas besoin de créer des comptes séparés
- ✅ **Synchronisation automatique** : Groupes et rôles gérés centralement
- ✅ **Sécurité renforcée** : Politique de mots de passe centralisée
- ✅ **Fallback local** : Possibilité de créer des comptes locaux si besoin

## 🎯 Fonctionnement

### Flux d'Authentification

```
1. Utilisateur entre username + password
   ↓
2. Si LDAP_ENABLED=true
   ↓
3. Tentative d'authentification LDAP
   ├─ ✅ Succès → Créer/Mettre à jour utilisateur dans DB
   └─ ❌ Échec → Essayer authentification locale
   ↓
4. Retour résultat + création session
```

### Gestion des Rôles

Les rôles sont déterminés par l'appartenance aux groupes LDAP :

| Groupe LDAP | Rôle Application |
|-------------|------------------|
| `instructors` (configurable) | `admin` |
| Autres groupes | `student` |

## 🔧 Configuration

### 1. Configuration du Serveur LDAP Synology

**Activer le serveur LDAP sur Synology** :

1. Ouvrir **Panneau de configuration** → **Serveur LDAP**
2. Activer le **Serveur LDAP**
3. Configurer le **Base DN** : `dc=mivegec,dc=fr` (exemple)
4. Noter le **port** (par défaut 389 pour LDAP, 636 pour LDAPS)

**Créer les groupes** :

1. Aller dans **Panneau de configuration** → **Utilisateur**
2. Onglet **Groupe**
3. Créer un groupe `instructors` pour les enseignants
4. Ajouter les utilisateurs instructeurs à ce groupe

### 2. Configuration de l'Application

Éditer le fichier `.env` à la racine du projet :

```bash
# ============================================================================
# AUTHENTIFICATION LDAP
# ============================================================================

# Activer LDAP
LDAP_ENABLED=true

# URL du serveur LDAP
# Pour container sur le même NAS : ldap://host.docker.internal:389
# Pour NAS externe : ldap://nas.mivegec.fr:389
# Pour LDAPS (sécurisé) : ldaps://nas.mivegec.fr:636
LDAP_URL=ldap://host.docker.internal:389

# Base DN (adapter selon votre configuration Synology)
LDAP_BASE_DN=dc=mivegec,dc=fr

# Compte de service (optionnel, requis si recherche anonyme désactivée)
LDAP_BIND_DN=cn=admin,dc=mivegec,dc=fr
LDAP_BIND_PASSWORD=votre-mot-de-passe-admin-ldap

# Base de recherche utilisateurs (si différent de BASE_DN)
LDAP_USER_SEARCH_BASE=ou=users,dc=mivegec,dc=fr

# Filtre de recherche
# Synology utilise généralement uid
LDAP_USER_SEARCH_FILTER=(uid={{username}})

# Base de recherche groupes
LDAP_GROUP_SEARCH_BASE=ou=groups,dc=mivegec,dc=fr

# Groupe pour les admins/instructeurs
LDAP_ADMIN_GROUP=instructors

# Timeout (5 secondes)
LDAP_TIMEOUT=5000
```

### 3. Configuration Docker pour Synology

**Important** : Le container doit pouvoir accéder au serveur LDAP du NAS.

**Option 1 : Accès au LDAP du NAS hôte**

Dans `docker-compose.yml`, le fichier est déjà configuré avec les variables d'environnement LDAP.

Pour accéder au LDAP du NAS depuis le container :
```yaml
# Utiliser l'IP du NAS ou host.docker.internal
LDAP_URL=ldap://host.docker.internal:389
```

**Option 2 : Network host** (si option 1 ne fonctionne pas)

```yaml
services:
  bash-training:
    network_mode: host
    # ... reste de la config
```

### 4. Vérification de la Configuration

**Test de connexion LDAP** (en tant qu'admin) :

```bash
# Via l'API (nécessite être connecté en tant qu'admin)
curl -X GET https://student-training.net.mivegec.fr/api/ldap/test \
  -H "Cookie: connect.sid=votre-session-id"
```

Résultat attendu :
```json
{
  "ldapEnabled": true,
  "connectionTest": {
    "success": true,
    "message": "LDAP connection successful"
  },
  "config": {
    "url": "ldap://host.docker.internal:389",
    "baseDN": "dc=mivegec,dc=fr",
    "userSearchBase": "ou=users,dc=mivegec,dc=fr",
    "groupSearchBase": "ou=groups,dc=mivegec,dc=fr"
  }
}
```

## 📊 Base de Données

### Modifications du Schéma

La table `users` a été étendue pour supporter LDAP :

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT,                    -- NULL pour utilisateurs LDAP
  role TEXT DEFAULT 'student',
  auth_method TEXT DEFAULT 'local',      -- 'local' ou 'ldap'
  ldap_dn TEXT,                          -- DN LDAP de l'utilisateur
  display_name TEXT,                     -- Nom d'affichage
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  last_login_at DATETIME                 -- Dernière connexion
);
```

### Gestion des Utilisateurs

**Création automatique** :
- Lors de la première connexion LDAP réussie, un utilisateur est créé dans la base de données
- Les informations sont synchronisées depuis LDAP (email, displayName, groupes)

**Mise à jour automatique** :
- À chaque connexion LDAP, les informations sont mises à jour (role, email, etc.)
- Le champ `last_login_at` est mis à jour

**Utilisateurs locaux vs LDAP** :
- Utilisateurs LDAP : `auth_method='ldap'`, `password_hash=NULL`
- Utilisateurs locaux : `auth_method='local'`, `password_hash` défini
- Un utilisateur LDAP ne peut PAS se connecter avec authentification locale

## 🔐 Sécurité

### Bonnes Pratiques

1. **Utiliser LDAPS** en production :
   ```bash
   LDAP_URL=ldaps://nas.mivegec.fr:636
   ```

2. **Compte de service dédié** :
   - Créer un compte de service avec permissions limitées
   - Uniquement lecture sur l'annuaire LDAP
   - Ne PAS utiliser le compte admin

3. **Filtres de recherche stricts** :
   ```bash
   # Limiter aux utilisateurs actifs
   LDAP_USER_SEARCH_FILTER=(&(uid={{username}})(accountStatus=active))
   ```

4. **Timeout approprié** :
   ```bash
   # 5 secondes pour éviter les blocages
   LDAP_TIMEOUT=5000
   ```

### Logs et Monitoring

Les événements LDAP sont loggés dans la console :

```
LDAP authentication successful for user: john.doe
LDAP authentication error: Connection timeout
Local authentication successful for user: admin
```

## 🧪 Tests

### Test Manuel

1. **Activer LDAP** dans `.env` :
   ```bash
   LDAP_ENABLED=true
   ```

2. **Démarrer l'application** :
   ```bash
   docker-compose up -d
   ```

3. **Tester la connexion** :
   - Ouvrir https://student-training.net.mivegec.fr
   - Se connecter avec un compte LDAP existant
   - Vérifier que la connexion fonctionne

4. **Vérifier le rôle** :
   - Si utilisateur dans groupe `instructors` : accès à `/admin.html`
   - Sinon : accès étudiant normal

### Cas de Test

| Cas | Résultat Attendu |
|-----|------------------|
| Utilisateur LDAP valide | ✅ Connexion réussie, création/MAJ dans DB |
| Mot de passe LDAP incorrect | ❌ Échec de connexion |
| Utilisateur dans groupe instructors | ✅ Rôle = admin |
| Utilisateur LDAP, puis LDAP désactivé | ✅ Bloqué (pas de password_hash local) |
| Compte local après LDAP activé | ✅ Fonctionne (fallback local) |

## ❌ Résolution de Problèmes

### Problème : "LDAP connection failed"

**Causes possibles** :
1. Serveur LDAP non accessible depuis le container
2. Port LDAP bloqué par le pare-feu
3. URL LDAP incorrecte

**Solutions** :
```bash
# Test depuis le container
docker exec -it bash-slurm-training sh
apk add openldap-clients
ldapsearch -x -H ldap://host.docker.internal:389 -b dc=mivegec,dc=fr

# Vérifier les logs
docker-compose logs -f bash-training
```

### Problème : "User not found in LDAP"

**Causes possibles** :
1. Base DN incorrecte
2. Filtre de recherche incorrect
3. Utilisateur pas dans la bonne OU

**Solutions** :
```bash
# Vérifier BASE_DN
LDAP_BASE_DN=dc=mivegec,dc=fr

# Vérifier USER_SEARCH_BASE
LDAP_USER_SEARCH_BASE=ou=users,dc=mivegec,dc=fr

# Tester le filtre
LDAP_USER_SEARCH_FILTER=(uid={{username}})
# ou
LDAP_USER_SEARCH_FILTER=(cn={{username}})
```

### Problème : "Bind failed"

**Causes possibles** :
1. Compte de service invalide
2. Mot de passe incorrect
3. DN du compte de service incorrect

**Solutions** :
```bash
# Test manuel du bind
ldapsearch -x -H ldap://nas:389 \
  -D "cn=admin,dc=mivegec,dc=fr" \
  -w "mot-de-passe" \
  -b "dc=mivegec,dc=fr"

# Ou sans bind (anonyme) si autorisé
LDAP_BIND_DN=
LDAP_BIND_PASSWORD=
```

### Problème : Rôle incorrect

**Cause** :
- Utilisateur pas dans le bon groupe LDAP

**Solution** :
```bash
# Vérifier le groupe admin
LDAP_ADMIN_GROUP=instructors

# Vérifier BASE pour groupes
LDAP_GROUP_SEARCH_BASE=ou=groups,dc=mivegec,dc=fr

# Ajouter l'utilisateur au groupe sur Synology
Panneau de configuration → Utilisateur → Groupe → instructors
```

## 📝 Migration vers LDAP

### Scénario 1 : Nouvelles Installations

1. Activer LDAP dès le début
2. Tous les utilisateurs se connectent via LDAP
3. Créer un compte admin local de secours (au cas où LDAP est indisponible)

### Scénario 2 : Installations Existantes

1. **Sauvegarder la base de données** :
   ```bash
   cp database/training.db database/training.db.backup
   ```

2. **Activer LDAP** dans `.env`

3. **Tester avec un utilisateur** :
   - Se connecter avec un compte LDAP
   - Vérifier que ça fonctionne

4. **Informer les utilisateurs** :
   - Utiliser les identifiants LDAP pour se connecter
   - Les comptes locaux restent fonctionnels (fallback)

5. **Migration optionnelle** :
   ```sql
   -- Marquer les comptes existants comme LDAP
   UPDATE users SET auth_method = 'ldap', password_hash = NULL
   WHERE username IN (SELECT uid FROM ldap_users);
   ```

## 🔗 Exemples de Configuration

### Configuration Synology Typique

```bash
# .env
LDAP_ENABLED=true
LDAP_URL=ldap://host.docker.internal:389
LDAP_BASE_DN=dc=synology,dc=me
LDAP_BIND_DN=
LDAP_BIND_PASSWORD=
LDAP_USER_SEARCH_BASE=
LDAP_USER_SEARCH_FILTER=(uid={{username}})
LDAP_GROUP_SEARCH_BASE=
LDAP_ADMIN_GROUP=instructors
```

### Configuration MIVEGEC Production

```bash
# .env
LDAP_ENABLED=true
LDAP_URL=ldaps://nas.mivegec.fr:636
LDAP_BASE_DN=dc=mivegec,dc=fr
LDAP_BIND_DN=cn=ldap-readonly,ou=services,dc=mivegec,dc=fr
LDAP_BIND_PASSWORD=secret-password
LDAP_USER_SEARCH_BASE=ou=users,dc=mivegec,dc=fr
LDAP_USER_SEARCH_FILTER=(uid={{username}})
LDAP_GROUP_SEARCH_BASE=ou=groups,dc=mivegec,dc=fr
LDAP_ADMIN_GROUP=instructors
LDAP_TIMEOUT=5000
```

## 📚 Référence API

### POST /api/login

**Comportement avec LDAP** :
1. Essaie LDAP si `LDAP_ENABLED=true`
2. Si échec LDAP, essaie authentification locale
3. Retourne les infos utilisateur avec `authMethod`

**Réponse** :
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "john.doe",
    "role": "student",
    "displayName": "John Doe",
    "authMethod": "ldap"
  }
}
```

### GET /api/ldap/test

**Requiert** : Admin

**Réponse** :
```json
{
  "ldapEnabled": true,
  "connectionTest": {
    "success": true,
    "message": "LDAP connection successful"
  },
  "config": {
    "url": "ldap://...",
    "baseDN": "dc=...",
    "userSearchBase": "ou=...",
    "groupSearchBase": "ou=..."
  }
}
```

## 🎓 Résumé

**Implémentation réussie de l'authentification LDAP** :

- ✅ Module LDAP (`auth/ldap-auth.js`)
- ✅ Support base de données (table `users` étendue)
- ✅ Intégration serveur (`server.js`)
- ✅ Configuration Docker (`docker-compose.yml`)
- ✅ Variables d'environnement (`.env.example`)
- ✅ Gestion des rôles (groupes LDAP → admin/student)
- ✅ Fallback authentification locale
- ✅ Documentation complète

**Prêt pour déploiement MIVEGEC** ! 🚀

---

**Date** : 30 Novembre 2024
**Version** : 1.0
**Statut** : ✅ Production Ready
