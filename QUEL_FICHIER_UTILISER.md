# Quel fichier docker-compose utiliser ?

## 📋 Résumé rapide

| Situation | Fichier à utiliser | Commande |
|-----------|-------------------|----------|
| **Installation normale** (Windows/Mac/Linux) | `docker-compose.yml` | `docker-compose up -d` |
| **Test sur Synology** (avec problème connexion) | `docker-compose.test.yml` | `docker-compose -f docker-compose.test.yml up -d` |

---

## 🎯 Cas d'usage détaillés

### ✅ Utilisez `docker-compose.yml` si :

- Vous installez pour la **première fois**
- Vous êtes sur **Windows**, **Mac** ou **Linux**
- Vous n'avez **pas** de problème de connexion
- Vous voulez l'installation **standard**

**Port :** 3000
**Commande :** `docker-compose up -d`

---

### 🔧 Utilisez `docker-compose.test.yml` si :

- Vous êtes sur **Synology NAS**
- Vous avez un **problème de connexion/inscription**
- Vous voulez tester en **parallèle** d'un autre container
- Vous suivez le guide `GUIDE_SIMPLE.md`

**Port :** 3001
**Commande :** `docker-compose -f docker-compose.test.yml up -d`

---

## 🔍 Différences techniques

### `docker-compose.yml` (Standard)

```yaml
ports:
  - "3000:3000"
environment:
  - NODE_ENV=production
  - BASE_URL=https://...
  - TRUST_PROXY=true
```

**Caractéristiques :**
- Mode production
- Cookies sécurisés (HTTPS)
- Port standard 3000
- Prévu pour reverse proxy

---

### `docker-compose.test.yml` (Test/Debug)

```yaml
ports:
  - "3001:3000"
environment:
  - NODE_ENV=development
  - BASE_URL=http://localhost:3001
  - TRUST_PROXY=false
```

**Caractéristiques :**
- Mode développement
- Cookies non sécurisés (HTTP OK)
- Port alternatif 3001
- Pas de reverse proxy

---

## 💡 Recommandation

**Pour 95% des cas, utilisez `docker-compose.yml`**

Le fichier `.test.yml` a été créé uniquement pour résoudre un problème spécifique sur Synology NAS.
