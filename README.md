# Formation Bash & SLURM - Système d'Apprentissage Interactif

Un système complet de formation en ligne pour apprendre les commandes Bash et SLURM, spécialement conçu pour les étudiants devant utiliser des clusters de calcul haute performance (HPC).

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)

---

## 🚨 Guides d'installation

- **Français :** [README.md](README.md) | **English:** [README_EN.md](README_EN.md)
- **Windows (WSL2) :** [INSTALLATION_WINDOWS.md](INSTALLATION_WINDOWS.md) - ⭐ Docker recommandé
- **Synology (problème connexion) :** [GUIDE_SIMPLE.md](GUIDE_SIMPLE.md)
- **Quel docker-compose utiliser ?** [QUEL_FICHIER_UTILISER.md](QUEL_FICHIER_UTILISER.md)

---

## 📋 Caractéristiques

### Terminal Interactif
- Terminal bash complet intégré dans le navigateur
- Environnement sandboxé et sécurisé pour chaque utilisateur
- Support de toutes les commandes bash standard

### Programme Structuré sur 8 Semaines
- **Semaine 1** : Introduction à Bash - Navigation et commandes de base
- **Semaine 2** : Manipulation de fichiers - Copie, déplacement, permissions
- **Semaine 3** : Redirections et Pipes - Combinaison de commandes
- **Semaine 4** : Scripts Bash - Variables, conditions, boucles
- **Semaine 5** : Introduction à SLURM - Gestionnaire de charge HPC
- **Semaine 6** : Soumission de Jobs SLURM - Ressources et job arrays
- **Semaine 7** : SLURM Avancé - Dépendances et optimisation
- **Semaine 8** : Bonnes Pratiques - Projet final complet

### 240 Exercices Interactifs
- **30 exercices par semaine** (6 exercices/jour × 5 jours)
- Validation automatique des réponses avec regex strictes
- Système de points et de progression
- Indices disponibles pour chaque exercice
- Possibilité de refaire les exercices à volonté
- Support bilingue (Français/English)

### Suivi de Progression
- Dashboard étudiant avec statistiques détaillées
- Progression par semaine visualisée
- Historique des tentatives conservé
- Points et taux de complétion

### Interface Instructeur
- Vue d'ensemble de tous les étudiants
- Progression individuelle détaillée
- Statistiques de la classe
- Export des données de progression

### Authentification LDAP
- Support authentification via serveur LDAP (Synology NAS)
- Gestion automatique des rôles basée sur groupes LDAP
- Synchronisation des informations utilisateur
- Fallback vers authentification locale si LDAP indisponible

## 🚀 Installation Rapide

### Option 1: Installation Locale (Développement)

**Prérequis**:
- Node.js 14 ou supérieur
- npm (inclus avec Node.js)
- Bash (Linux/macOS ou WSL2 sur Windows)

```bash
git clone <url-du-depot>
cd student-training
chmod +x scripts/setup.sh
./scripts/setup.sh
npm start
```

Accédez à l'application : `http://localhost:3000`

### Option 2: Déploiement Synology NAS (Production)

**Recommandé pour déploiement MIVEGEC** 🎯

**Prérequis**:
- Synology NAS avec DSM 7.x
- Container Manager installé
- Nom de domaine configuré : student-training.net.mivegec.fr

**Installation rapide (5 minutes)** :

1. **Transférer les fichiers** sur le NAS : `/volume1/docker/student-training/`
2. **Créer `.env`** (copier `.env.example` et générer SESSION_SECRET)
3. **Container Manager** → Créer projet → Pointer vers `/docker/student-training/`
4. **Reverse Proxy** → Créer règle HTTPS (activer WebSocket !)
5. **Tester** : https://student-training.net.mivegec.fr

**Documentation** :
- 📘 [SYNOLOGY_QUICKSTART.md](SYNOLOGY_QUICKSTART.md) - Guide rapide 5 minutes
- 📚 [SYNOLOGY_DEPLOYMENT.md](SYNOLOGY_DEPLOYMENT.md) - Guide complet détaillé

### Option 3: Déploiement Docker Standard (Serveur Linux)

**Prérequis**:
- Docker et Docker Compose installés
- Serveur Linux (Ubuntu, Debian, CentOS, etc.)

```bash
git clone <url-du-depot>
cd student-training

# Build (3-5 minutes)
docker build -t bash-training .

# Ou avec docker-compose
docker-compose up -d
```

**Documentation**: [docs/DOCKER_BUILD_GUIDE.md](docs/DOCKER_BUILD_GUIDE.md)

### Documentation

Pour plus de détails, consultez [DOCUMENTATION.md](DOCUMENTATION.md)

## 📖 Utilisation

### Pour les Étudiants

1. **Inscription**
   - Accédez à `http://localhost:3000`
   - Créez un compte avec nom d'utilisateur, email et mot de passe
   - Connectez-vous

2. **Navigation**
   - Parcourez les 8 semaines de contenu
   - Lisez les explications théoriques
   - Travaillez sur les exercices interactifs

3. **Exercices**
   - Lisez attentivement les instructions
   - Utilisez le terminal interactif pour pratiquer
   - Validez votre réponse
   - Consultez les indices si nécessaire
   - Recommencez jusqu'à réussir

4. **Progression**
   - Suivez votre progression globale dans la barre latérale
   - Visualisez vos points et exercices complétés
   - Déverrouillez les semaines progressivement

### Pour les Instructeurs

1. **Accès au Dashboard**
   - Créez un compte normalement
   - Demandez à l'administrateur système de changer votre rôle en "admin"
   - Accédez à `http://localhost:3000/admin.html`

2. **Fonctionnalités**
   - Vue d'ensemble de tous les étudiants
   - Statistiques de la classe
   - Progression individuelle détaillée par étudiant
   - Identification des étudiants en difficulté

## 🏗️ Architecture

### Backend
- **Node.js/Express** - Serveur web et API REST
- **SQLite** - Base de données (facile à déployer)
- **node-pty** - Émulation de terminal
- **WebSocket** - Communication temps réel avec le terminal
- **bcrypt** - Hachage sécurisé des mots de passe

### Frontend
- **Vanilla JavaScript** - Pas de framework lourd
- **xterm.js** - Émulateur de terminal dans le navigateur
- **CSS3** - Interface moderne et responsive

### Base de Données

Tables principales :
- `users` - Comptes utilisateurs
- `weeks` - Contenu pédagogique des 8 semaines
- `exercises` - 96 exercices avec validation
- `user_progress` - Suivi de la progression
- `attempt_history` - Historique des tentatives

## 📁 Structure du Projet

```
student-training/
├── server.js                 # Serveur Express principal
├── package.json              # Dépendances npm
├── database/
│   ├── db.js                # Classe de gestion de la BDD
│   └── training.db          # Base de données SQLite
├── scripts/
│   ├── setup.sh             # Script d'installation
│   ├── seed-exercises.js    # Chargement exercices 1-3
│   ├── seed-advanced-exercises.js  # Exercices 4-8
│   ├── add-30-exercises-per-week.js  # Nouveaux exercices (30/semaine)
│   └── initialize-exercise-files.js  # Initialisation auto fichiers
├── public/
│   ├── index.html           # Interface étudiante
│   ├── admin.html           # Dashboard instructeur
│   ├── css/
│   │   └── style.css        # Styles
│   └── js/
│       ├── app.js           # Application frontend
│       └── i18n.js          # Système de traduction FR/EN
├── user_terminals/          # Environnements utilisateurs
├── docs/                    # Documentation complète (15 fichiers)
└── logs/                    # Historique du développement (19 fichiers)
```

## 🎯 Exemples d'Exercices

### Semaine 1 - Exercice Basique
```
Titre: Où suis-je?
Description: Affichez votre répertoire de travail actuel
Commande attendue: pwd
Points: 10
Difficulté: Facile
```

### Semaine 4 - Script Bash
```
Titre: Boucle for simple
Description: Créez une boucle qui affiche les nombres de 1 à 5
Commande: for i in {1..5}; do echo $i; done
Points: 20
Difficulté: Moyenne
```

### Semaine 6 - SLURM Job Array
```
Titre: Job array simple
Description: Créez un job array avec 10 instances
Directive: #SBATCH --array=1-10
Points: 25
Difficulté: Difficile
```

## 🔒 Sécurité

### Environnement Sandboxé
- Chaque utilisateur a son propre répertoire isolé
- Les terminaux sont restreints aux répertoires utilisateurs
- Pas d'accès au système de fichiers principal

### Authentification
- Mots de passe hachés avec bcrypt
- Sessions sécurisées avec express-session
- Protection CSRF intégrée

### Recommandations Production
1. Utilisez HTTPS (TLS/SSL)
2. Configurez un reverse proxy (nginx)
3. Changez le secret de session
4. Limitez les ressources par utilisateur
5. Configurez des sauvegardes régulières

## 🧪 Système de Validation

Le système supporte plusieurs types de validation :

1. **Validation de commande** - Vérifie la commande exacte tapée
2. **Validation de sortie** - Vérifie le résultat dans le terminal
3. **Validation de fichier** - Vérifie l'existence/contenu de fichiers
4. **Validation regex** - Validation flexible par expressions régulières

## 📊 Statistiques

- **8 semaines** de contenu pédagogique
- **240 exercices** interactifs (30 par semaine)
  - Semaines 1-3: 90 exercices (30/semaine)
  - Semaines 4-8: 60 exercices (12/semaine - en cours de développement)
- **3 niveaux** de difficulté (facile, moyen, difficile)
- **6 exercices/jour** × 5 jours de formation
- Support **bilingue** (Français/English)
- Support de **multiples étudiants** simultanés
- **Initialisation automatique** des fichiers requis par exercice

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

### Ajout d'Exercices

Pour ajouter de nouveaux exercices, modifiez les fichiers dans `scripts/` :
- `seed-exercises.js` pour les semaines 1-3 (base: 12 ex/semaine)
- `add-30-exercises-per-week.js` pour les nouveaux exercices (semaine 1)
- `add-weeks-2-3.js` pour les nouveaux exercices (semaines 2-3)
- `seed-advanced-exercises.js` pour les semaines 4-8

Format d'un exercice :
```javascript
{
  week_number: 1,
  exercise_number: 1,
  title: "Titre de l'exercice",
  description: "Description courte",
  instructions: "<p>Instructions HTML</p>",
  hints: "Indice pour aider l'étudiant",
  validation_type: "command", // ou "output", "file_exists", etc.
  validation_data: JSON.stringify({
    expected_command: "pwd",
    alternatives: ["pwd "]
  }),
  points: 10,
  difficulty: "easy" // "easy", "medium", "hard"
}
```

## 🐛 Résolution de Problèmes

### Le terminal ne s'affiche pas
- Vérifiez que node-pty est correctement installé
- Sur certains systèmes : `npm rebuild node-pty`

### Erreurs de compilation node-pty
- Installez les outils de build :
  - Ubuntu/Debian : `sudo apt-get install build-essential python3`
  - macOS : `xcode-select --install`

### Base de données corrompue
```bash
rm database/training.db
node scripts/seed-exercises.js
node scripts/seed-advanced-exercises.js
```

Consultez [DOCUMENTATION.md](DOCUMENTATION.md) et le répertoire [docs/](docs/) pour plus de détails.

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👥 Auteurs

Développé pour faciliter l'apprentissage des commandes Bash et SLURM pour les étudiants en calcul haute performance.

## 🙏 Remerciements

- [xterm.js](https://xtermjs.org/) - Émulateur de terminal
- [node-pty](https://github.com/microsoft/node-pty) - Interface PTY pour Node.js
- [Express](https://expressjs.com/) - Framework web
- [SQLite](https://www.sqlite.org/) - Base de données

## 📮 Support

Pour obtenir de l'aide :
- Consultez [DOCUMENTATION.md](DOCUMENTATION.md) pour la documentation complète
- Consultez le répertoire [docs/](docs/) pour les guides détaillés
- Consultez le répertoire [logs/](logs/) pour l'historique du développement
- Créez une issue sur GitHub si nécessaire

## 🗺️ Roadmap

Fonctionnalités implémentées :
- [x] Support multilingue (FR/EN) ✅
- [x] Docker container pour déploiement ✅
- [x] Export des progressions (JSON/CSV/HTML) ✅
- [x] 30 exercices par semaine (vs 12) ✅
- [x] Initialisation automatique des fichiers ✅
- [x] Validations strictes avec regex ✅

Fonctionnalités futures envisagées :
- [ ] Étendre à 30 exercices/semaine pour semaines 4-8
- [ ] Système de badges et récompenses
- [ ] Mode compétition/classement
- [ ] Exercices avec SLURM réel (connexion à un vrai cluster)
- [ ] Tests automatisés
- [ ] Exercices personnalisés par l'instructeur
- [ ] Intégration LMS (Moodle, Canvas)

---

**Note** : Ce système est conçu pour l'apprentissage. Pour utiliser SLURM en production, connectez-vous à un vrai cluster HPC.
