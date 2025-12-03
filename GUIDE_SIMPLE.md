# 🔧 Guide Simple - Correction du problème de connexion (Synology)

> **Note :** Ce guide est uniquement pour le **NAS Synology** avec le problème de connexion. Pour une installation standard (Windows/Mac/Linux), utilisez simplement `docker-compose.yml`.

## Le problème

Les boutons de connexion/inscription ne fonctionnent pas sur votre NAS Synology.

**Cause :** Le container est en mode `production` avec cookies sécurisés (HTTPS), mais vous accédez en HTTP.

## La solution en 3 fichiers

Il faut changer 3 fichiers sur votre NAS :

### 1. `.env.test` (NOUVEAU fichier à créer)

Ce fichier configure le container en mode développement pour les tests.

```bash
# Configuration pour environnement de test
NODE_ENV=development
SESSION_SECRET=test-secret-change-me
BASE_URL=http://localhost:3001
TRUST_PROXY=false
LDAP_ENABLED=false
```

### 2. `docker-compose.test.yml` (fichier à modifier)

Changez la ligne 19 :

**AVANT :**
```yaml
- NODE_ENV=production
```

**APRÈS :**
```yaml
- NODE_ENV=${NODE_ENV:-development}
```

### 3. `Dockerfile` (fichier à modifier)

Ajoutez cette ligne après la ligne 39 (après `COPY . .`) :

```dockerfile
# Rebuild des modules natifs pour être sûr de la compatibilité architecture
RUN npm rebuild better-sqlite3 --build-from-source
```

---

## Comment appliquer la correction sur Synology

### Étape 1 : Transférer les fichiers modifiés

1. **Sur votre Mac**, copiez les 3 fichiers modifiés :
   - `.env.test` (nouveau)
   - `docker-compose.test.yml` (modifié)
   - `Dockerfile` (modifié)

2. **Ouvrez File Station** sur votre NAS (DSM)
   - Allez dans `Panneau de configuration` → `File Station`
   - Naviguez vers le dossier de l'application (ex: `/docker/student-training/`)

3. **Uploadez les fichiers** :
   - Paramètres (⚙️) → Activez "Afficher les fichiers cachés"
   - Glissez-déposez les 3 fichiers dans File Station

### Étape 2 : Rebuild le container

1. **Container Manager** → Onglet **Container**

2. **Arrêter** le container `bash-slurm-training-test` :
   - Sélectionnez-le
   - Action → Arrêter
   - Action → Supprimer (les données persistent)

3. **Rebuild l'image** :
   - Onglet **Image**
   - Supprimer l'ancienne image si elle existe
   - Créer → Build from Dockerfile
   - Sélectionnez votre `Dockerfile` modifié
   - Build (prend 10-15 minutes)

4. **Créer le nouveau container** :
   - Onglet **Projet** (recommandé) ou **Container**
   - Utilisez `docker-compose.test.yml`
   - **IMPORTANT :** Vérifiez que `NODE_ENV=development`

### Étape 3 : Tester

1. Ouvrez `http://votre-nas:3001`
2. Cliquez sur "Inscription"
3. Créez un compte test
4. Connectez-vous
5. ✅ Ça doit fonctionner !

---

## Vérification rapide

Si ça ne marche toujours pas :

1. **Container Manager** → Container → `bash-slurm-training-test`
2. Action → **Modifier** → Variables d'environnement
3. Vérifiez : `NODE_ENV` doit être `development`
4. Si c'est `production`, changez-le en `development`
5. Redémarrez le container

---

## Les fichiers modifiés sont déjà dans votre projet

Les 3 fichiers ont été corrigés dans :
```
/Users/loictalignani/student-training/
  ├── .env.test           ← NOUVEAU
  ├── docker-compose.test.yml  ← MODIFIÉ
  └── Dockerfile          ← MODIFIÉ
```

Il suffit de les transférer sur le NAS via File Station et rebuild le container.

---

**C'est tout !** Pas besoin de scripts compliqués, juste ces 3 fichiers.
