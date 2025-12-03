# Guide de Démarrage Rapide

## Installation en 5 minutes

### Étape 1: Vérifier les prérequis

```bash
node --version    # Doit être >= 14.0.0
npm --version     # Vérifie que npm est installé
bash --version    # Vérifie que bash est disponible
```

### Étape 2: Installation automatique

```bash
# Clone (ou décompresse le projet)
cd student-training

# Installation complète en une commande
chmod +x scripts/setup.sh
./scripts/setup.sh
```

Le script d'installation va:
- ✓ Installer les dépendances npm
- ✓ Créer les répertoires nécessaires
- ✓ Initialiser la base de données
- ✓ Charger les 96 exercices

### Étape 3: Démarrer

```bash
npm start
```

Ouvrez votre navigateur: **http://localhost:3000**

## Premier Lancement

### 1. Créer un compte étudiant

- Cliquez sur "Inscription"
- Remplissez: nom d'utilisateur, email, mot de passe
- Cliquez sur "S'inscrire"
- Connectez-vous avec vos identifiants

### 2. Commencer la formation

- Vous arrivez sur la Semaine 1
- Lisez le contenu pédagogique
- Cliquez sur un exercice pour commencer

### 3. Faire un exercice

1. **Lisez les instructions** de l'exercice
2. **Tapez vos commandes** dans le terminal interactif
3. **Validez** votre réponse avec le bouton "Valider l'exercice"
4. Si incorrect, **consultez l'indice** et réessayez
5. Une fois réussi, passez à l'exercice suivant!

## Créer un compte instructeur

```bash
# 1. Créez un compte normalement via l'interface web

# 2. Connectez-vous à la base de données
sqlite3 database/training.db

# 3. Changez le rôle
UPDATE users SET role = 'admin' WHERE username = 'votre_username';
.quit

# 4. Accédez au dashboard
# http://localhost:3000/admin.html
```

## Structure du Programme

### 📅 8 Semaines de Formation

| Semaine | Sujet | Exercices | Difficulté |
|---------|-------|-----------|------------|
| 1 | Bash Basics | 12 | ⭐ Facile |
| 2 | Manipulation de Fichiers | 12 | ⭐⭐ Moyenne |
| 3 | Redirections & Pipes | 12 | ⭐⭐ Moyenne |
| 4 | Scripts Bash | 12 | ⭐⭐⭐ Difficile |
| 5 | Introduction SLURM | 12 | ⭐⭐ Moyenne |
| 6 | Jobs SLURM | 12 | ⭐⭐⭐ Difficile |
| 7 | SLURM Avancé | 12 | ⭐⭐⭐ Difficile |
| 8 | Best Practices | 12 | ⭐⭐⭐ Difficile |

**Total: 96 exercices, 1470 points**

## Raccourcis Clavier dans le Terminal

- `Ctrl+C` - Interrompre la commande en cours
- `Ctrl+L` - Effacer l'écran
- `↑` / `↓` - Naviguer dans l'historique des commandes
- `Tab` - Auto-complétion
- `Ctrl+A` - Début de ligne
- `Ctrl+E` - Fin de ligne

## Commandes Bash Essentielles

### Semaine 1 - Navigation
```bash
pwd              # Afficher le répertoire courant
ls               # Lister les fichiers
ls -la           # Liste détaillée avec fichiers cachés
cd directory     # Changer de répertoire
cd ..            # Remonter au parent
cd ~             # Retour au home
mkdir folder     # Créer un répertoire
touch file.txt   # Créer un fichier vide
```

### Semaine 2 - Manipulation
```bash
cp file1 file2        # Copier
cp -r dir1 dir2       # Copier récursivement
mv old new            # Renommer/déplacer
rm file               # Supprimer fichier
rm -r directory       # Supprimer répertoire
chmod +x script.sh    # Rendre exécutable
grep 'text' file      # Rechercher dans un fichier
find . -name '*.txt'  # Trouver des fichiers
```

### Semaine 3 - Redirections
```bash
cmd > file        # Rediriger sortie (écrase)
cmd >> file       # Rediriger sortie (ajoute)
cmd1 | cmd2       # Pipe
sort file | uniq  # Trier et supprimer doublons
wc -l file        # Compter les lignes
head -n 5 file    # 5 premières lignes
tail -n 5 file    # 5 dernières lignes
```

### Semaine 4 - Scripts
```bash
#!/bin/bash
# Mon premier script

NAME="World"
echo "Hello $NAME"

if [ -f file.txt ]; then
    echo "Fichier existe"
fi

for i in {1..5}; do
    echo $i
done
```

### Semaine 5 - SLURM Basics
```bash
sinfo             # Info partitions/noeuds
squeue            # Jobs en queue
squeue -u $USER   # Mes jobs
sbatch job.sh     # Soumettre un job
scancel 12345     # Annuler un job
sacct             # Historique
```

### Semaine 6 - Jobs SLURM
```bash
#!/bin/bash
#SBATCH --job-name=test
#SBATCH --time=01:00:00
#SBATCH --ntasks=1
#SBATCH --mem=4G
#SBATCH --output=job_%j.out

echo "Job running on $(hostname)"
```

## Conseils pour Réussir

### ✅ Bonnes Pratiques

1. **Lisez attentivement** les instructions avant de commencer
2. **Testez vos commandes** dans le terminal avant de valider
3. **Utilisez les indices** si vous êtes bloqué (pas de pénalité!)
4. **Refaites les exercices** pour consolider vos connaissances
5. **Progressez à votre rythme** - pas de limite de temps

### ⚠️ Pièges Courants

- **Espaces** : `var=value` (correct) vs `var = value` (incorrect)
- **Guillemets** : Utilisez-les pour les chaînes avec espaces
- **Chemins** : Attention aux majuscules/minuscules
- **Permissions** : N'oubliez pas `chmod +x` pour les scripts

### 💡 Astuces

- Utilisez `man commande` pour voir la documentation
- `--help` fonctionne aussi : `ls --help`
- `history` pour voir vos commandes précédentes
- `clear` pour nettoyer l'écran

## Dépannage Rapide

### Le terminal ne s'affiche pas
```bash
npm rebuild node-pty
npm start
```

### Erreur "Cannot find module"
```bash
rm -rf node_modules
npm install
```

### Réinitialiser la base de données
```bash
rm database/training.db
node scripts/seed-exercises.js
node scripts/seed-advanced-exercises.js
```

### Le port 3000 est déjà utilisé
```bash
PORT=3001 npm start
```

## Ressources Supplémentaires

### Documentation
- [INSTALL.md](INSTALL.md) - Guide d'installation complet
- [README.md](README.md) - Documentation complète
- [CLAUDE.md](CLAUDE.md) - Guide pour développeurs

### Aide en Ligne
- [Bash Guide](https://www.gnu.org/software/bash/manual/)
- [SLURM Documentation](https://slurm.schedmd.com/)
- [Explainshell](https://explainshell.com/) - Explications des commandes

## Workflow Typique d'Apprentissage

```
Semaine 1
  ↓
Lire le contenu théorique
  ↓
Exercice 1 → Exercice 2 → ... → Exercice 12
  ↓                                ↓
Échec? ← Indice               Réussite! → Points gagnés
  ↓                                ↓
Réessayer                      Exercice suivant
  ↓
Semaine complétée (12/12)
  ↓
Semaine 2
  ↓
...
  ↓
Semaine 8 complétée
  ↓
🎓 Formation terminée!
```

## Progression Recommandée

**Débutants:**
- 1-2 heures par semaine
- 2-3 exercices par session
- Utilisez tous les indices disponibles
- Durée totale: ~8 semaines

**Intermédiaires:**
- 1-2 heures par semaine
- 4-6 exercices par session
- Consultez les indices seulement si bloqué
- Durée totale: ~4-6 semaines

**Avancés:**
- Peut compléter en 2-3 semaines
- Utilisez comme révision/certification
- Minimum d'indices

## Support

**Problèmes techniques:**
1. Vérifiez [INSTALL.md](INSTALL.md) - Section dépannage
2. Consultez les logs: `npm start` affiche les erreurs
3. Vérifiez que bash et node sont installés

**Questions sur les exercices:**
- Relisez les instructions
- Consultez l'indice
- Essayez `man commande`
- Regardez les exemples dans le contenu de la semaine

---

**Prêt à commencer? Lancez `npm start` et bon apprentissage! 🚀**
