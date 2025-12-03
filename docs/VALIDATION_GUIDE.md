# Guide des Validations - Semaines 1-3

Ce document détaille toutes les validations appliquées aux exercices des semaines 1, 2 et 3.

## Principe

Les validations utilisent des expressions régulières (regex) pour vérifier que:
1. La **commande exacte** demandée a été tapée
2. Les **arguments spécifiques** sont présents
3. Les **options correctes** sont utilisées

## Semaine 1: Introduction à Bash

| # | Exercice | Commande attendue | Validation Regex | Accepte | Refuse |
|---|----------|-------------------|------------------|---------|--------|
| 1 | Où suis-je? | `pwd` | `\bpwd\b` | pwd | pwds, npwd |
| 2 | Lister fichiers | `ls` | `\bls\b(?!\s*-[a-z])` | ls | ls -l, ls -a |
| 3 | Créer répertoire | `mkdir projects` | `mkdir\s+projects\b` | mkdir projects | mkdir test |
| 4 | Naviguer | `cd projects` | `cd\s+projects\b` | cd projects | cd test |
| 5 | Fichier vide | `touch readme.txt` | `touch\s+readme\.txt\b` | touch readme.txt | touch test.txt |
| 6 | Afficher texte | `echo Hello World` | output exact | Hello World | hello world |
| 7 | Liste détaillée | `ls -l` | `ls\s+-[^\s]*l` | ls -l, ls -la | ls |
| 8 | Fichiers cachés | `ls -a` | `ls\s+-[^\s]*a` | ls -a, ls -la | ls |
| 9 | Remonter | `cd ..` | `cd\s+\.\.` | cd .. | cd |
| 10 | Chemin absolu | `cd ~` ou `cd` | `cd(\s+(~|\$HOME))?$` | cd ~, cd, cd $HOME | cd /home |
| 11 | Plusieurs dirs | `mkdir data scripts results` | `mkdir\s+.*\b(data)\b.*\b(scripts)\b.*\b(results)\b` | mkdir data scripts results | mkdir test1 test2 |
| 12 | Manuel | `man ls` | `(man\s+ls\|list\s+directory\|ls\s+-\s+list)` | man ls, output manuel | man cd |

## Semaine 2: Manipulation de fichiers

| # | Exercice | Commande attendue | Validation Regex | Notes |
|---|----------|-------------------|------------------|-------|
| 13 | Copier fichier | `cp data.txt backup/` | `cp\s+data\.txt\s+backup` | Noms exacts |
| 14 | Renommer | `mv oldname.txt newname.txt` | `mv\s+oldname\.txt\s+newname\.txt` | Noms exacts |
| 15 | Supprimer | `rm temp.txt` | `rm\s+temp\.txt\b` | Nom exact |
| 16 | Copie récursive | `cp -r project project_backup` | `cp\s+-[^\s]*r[^\s]*\s+project\s+project_backup` | Option -r requise |
| 17 | Rechercher | `find . -name "*.txt"` | `find\s+\.\s+-name\s+["\']?\*\.txt["\']?` | Syntaxe find |
| 18 | Afficher contenu | `cat message.txt` | `cat\s+message\.txt\b` | Nom exact |
| 19 | Grep | `grep "error" file` | `grep\s+["\']?error["\']?\s+\w+` | Pattern + fichier |
| 20 | Permissions | `ls -l` | `ls\s+-[^\s]*l` | Voir permissions |
| 21 | Chmod | `chmod 644 file` | `chmod\s+([0-7]{3}\|[+-][rwx]+)\s+\w+` | Notation octale ou symbolique |
| 22 | Compter lignes | `wc -l file` | `wc\s+-l\s+\w+` | Option -l |
| 23 | Wildcards | `ls *.log` | `ls\s+.*\*\.log` | Pattern *.log |
| 24 | Supprimer dir | `rm -r dir` ou `rmdir` | `(rm\s+-[^\s]*r\|rmdir)\s+\w+` | Option -r ou rmdir |

## Semaine 3: Redirection et Pipes

| # | Exercice | Commande attendue | Validation Regex | Notes |
|---|----------|-------------------|------------------|-------|
| 25 | Redirection | `cmd > file.txt` | `\w+\s+>\s+\w+\.txt` | Opérateur > |
| 26 | Ajout | `cmd >> file` | `\w+\s+>>\s+\w+` | Opérateur >> |
| 27 | Premier pipe | `cmd1 \| cmd2` | `\w+.*\|.*\w+` | Opérateur \| |
| 28 | Trier | `sort file` | `sort\s+\w+` | Commande sort |
| 29 | Doublons | `uniq file` | `uniq\s+\w+` | Commande uniq |
| 30 | Head/Tail | `head file` ou `tail file` | `(head\|tail)\s+(-n\s+\d+\s+)?\w+` | head ou tail |
| 31 | Compter | `wc file` | `wc\s+` | Commande wc |
| 32 | Tee | `cmd \| tee file` | `\w+.*\|.*tee\s+\w+` | Pipe + tee |
| 33 | Erreurs | `cmd 2> error.log` | `\w+.*2>\s*\w+` | Redirection 2> |
| 34 | Tout | `cmd &> all.log` | `\w+.*((&>)\|(2>&1))\s*\w*` | &> ou 2>&1 |
| 35 | Pipeline | `c1 \| c2 \| c3` | `\w+.*\|.*\w+.*\|.*\w+` | Multiple pipes |
| 36 | Grep pipe | `cmd \| grep pattern` | `\w+.*\|.*grep` | Pipe vers grep |

## Notation Regex

### Éléments communs

- `\b` : Limite de mot (empêche les correspondances partielles)
- `\s+` : Un ou plusieurs espaces
- `\w+` : Un ou plusieurs caractères alphanumériques
- `\.` : Point littéral (échappé)
- `(?!...)` : Negative lookahead (ne doit PAS être suivi de...)
- `[^\s]*` : Zéro ou plusieurs caractères non-espace
- `|` : OU logique
- `(...)` : Groupe de capture

### Exemples de matching

```bash
# Pattern: mkdir\s+projects\b
mkdir projects       ✅ Match
mkdir  projects      ✅ Match (espaces multiples)
mkdir project        ❌ No match (manque 's')
mkdir projects2      ❌ No match (\b empêche)
mkdir test           ❌ No match (mauvais nom)

# Pattern: cp\s+-[^\s]*r[^\s]*\s+
cp -r src dst        ✅ Match
cp -rv src dst       ✅ Match
cp -R src dst        ✅ Match
cp src dst           ❌ No match (pas de -r)

# Pattern: \w+.*\|.*\w+
cat file | grep x    ✅ Match
ls -l | sort         ✅ Match
echo test            ❌ No match (pas de pipe)
```

## Validation côté serveur

Le code de validation se trouve dans `/database/db.js`:

```javascript
validateRegex(validationData, output) {
  const pattern = new RegExp(validationData.pattern, validationData.flags || '');
  return pattern.test(output);
}
```

## Cas spéciaux

### Exercise 6 (echo Hello World)
Type: `output` - Vérifie que la sortie contient exactement "Hello World"

### Exercises avec fichiers
Les exercices qui créent des fichiers nécessitent que l'étudiant:
1. Tape la commande de création
2. Peut optionnellement vérifier avec `ls` ou `cat`
3. La validation cherche la commande dans la sortie du terminal

## Testing

Pour tester une validation:

```bash
# Exemple: Exercice 3 (mkdir projects)
1. Aller à l'exercice
2. Taper: mkdir test
3. Valider → ❌ Devrait échouer
4. Taper: mkdir projects
5. Valider → ✅ Devrait réussir
```

## Notes importantes

1. **Case insensitive**: La plupart des validations ont le flag `i` (insensible à la casse)
2. **Espaces flexibles**: Les regex acceptent des espaces multiples
3. **Terminal output**: Les validations s'appliquent sur TOUTE la sortie du terminal, qui inclut:
   - Le prompt bash
   - La commande tapée (echo par bash)
   - La sortie de la commande

4. **Debugging**:
   - Console navigateur (F12) : logs côté client
   - Console serveur : logs de validation détaillés

## Initialisation Automatique des Fichiers (Nouveau!)

**Mise à jour 30 Nov 2024**: 17 exercices nécessitent des fichiers/répertoires préexistants.

### Système d'initialisation
Quand un étudiant charge un exercice, le serveur crée automatiquement tous les fichiers requis:

**Exercices concernés**:
- Ex 13: `data.txt`, `backup/`
- Ex 14: `oldname.txt`
- Ex 15: `temp.txt`
- Ex 16: `project/` avec fichiers
- Ex 18: `message.txt`
- Ex 19: `log.txt` (avec ERROR, INFO, WARNING)
- Ex 20: `fichier.txt`
- Ex 21: `script.sh`
- Ex 22: `data.csv`
- Ex 23: `*.log` (app, error, access)
- Ex 24: `temp_dir/` avec fichiers
- Ex 27: `fichier.txt` (avec "pattern")
- Ex 28: `names.txt`
- Ex 29: `duplicates.txt`
- Ex 30: `longfile.txt`
- Ex 31: `countme.txt`

**Scripts créés**:
- `scripts/analyze-exercise-requirements.js` - Analyse des besoins
- `scripts/initialize-exercise-files.js` - Création automatique
- Intégré dans `server.js` (route GET /api/exercise/:exerciseId)

**Aucune action requise** de la part des étudiants - tout est automatique!

## Fichiers modifiés

- `/database/db.js` : Logique de validation + logs
- `/public/js/app.js` : Capture de sortie terminal + logs client
- `/scripts/fix-all-weeks-strict.js` : Script de mise à jour des validations
- `/scripts/analyze-exercise-requirements.js` : Analyse des besoins (nouveau)
- `/scripts/initialize-exercise-files.js` : Initialisation fichiers (nouveau)
- `/server.js` : Intégration auto-initialisation (lignes 11, 109-115)
