# Guide des Traductions / Translation Guide

## 🌍 Système de traduction

L'application supporte le **français** et l'**anglais** via un système de traduction à deux niveaux :

### Niveau 1 : Interface (i18n.js) ✅
Les éléments de l'interface (boutons, labels, messages) sont traduits via `/public/js/i18n.js`.
**Status :** Complet pour FR/EN

### Niveau 2 : Contenu de la base de données
Les semaines et exercices sont stockés en base de données avec des colonnes `_en` pour l'anglais.

## 📊 État actuel des traductions

| Élément | Français | Anglais | Status |
|---------|----------|---------|--------|
| **Interface** | ✅ | ✅ | Complet |
| **Semaine 1** | ✅ | ✅ | Complet |
| **Semaine 2** | ✅ | ✅ | Complet |
| **Semaine 3** | ✅ | ✅ | Complet |
| **Semaines 4-8** | ✅ | ❌ | À traduire |
| **Exercices S1 (3 premiers)** | ✅ | ✅ | Complet |
| **Autres exercices** | ✅ | ❌ | À traduire |

## 🔧 Migration déjà appliquée

Le script `add-english-translations.js` a déjà :
- ✅ Ajouté les colonnes `_en` aux tables `weeks` et `exercises`
- ✅ Traduit les semaines 1-3
- ✅ Traduit les 3 premiers exercices de la semaine 1

## 📝 Comment ajouter des traductions

### Méthode 1 : SQL direct

```bash
sqlite3 database/training.db
```

```sql
-- Traduire une semaine
UPDATE weeks SET
  title_en = 'Bash Scripts',
  description_en = 'Learn variables, conditions and loops',
  content_en = '<h3>Objectives...</h3>...'
WHERE week_number = 4;

-- Traduire un exercice
UPDATE exercises SET
  title_en = 'Create a variable',
  description_en = 'Create a variable named MY_VAR',
  instructions_en = '<p>Use the syntax...</p>',
  hints_en = 'Remember the $ symbol'
WHERE week_number = 4 AND exercise_number = 1;
```

### Méthode 2 : Script Node.js

Créez un script similaire à `add-english-translations.js` pour les semaines 4-8.

## 🧪 Tester les traductions

1. Démarrer l'application : `npm start`
2. Se connecter
3. Cliquer sur le sélecteur de langue (FR/EN)
4. Vérifier que le contenu change

**Note :** Si vous modifiez la base de données pendant que l'application tourne, rechargez la page.

## 📋 Structure de la base de données

### Table `weeks`
```sql
- week_number
- title          (français)
- title_en       (anglais)
- description    (français)
- description_en (anglais)
- content        (français, HTML)
- content_en     (anglais, HTML)
```

### Table `exercises`
```sql
- id
- week_number
- exercise_number
- title            (français)
- title_en         (anglais)
- description      (français)
- description_en   (anglais)
- instructions     (français, HTML)
- instructions_en  (anglais, HTML)
- hints            (français)
- hints_en         (anglais)
```

## 🚀 Prochaines étapes

Pour compléter la traduction :

1. **Semaines 4-8** : Traduire title, description, content
2. **Tous les exercices** : Traduire title, description, instructions, hints

Vous pouvez le faire :
- Manuellement via SQL
- En créant un script Node.js
- En important un fichier CSV avec les traductions

## 💡 Conseils

- Gardez la même structure HTML dans `content_en` et `instructions_en`
- Testez après chaque traduction
- Utilisez des transactions SQL pour éviter les erreurs partielles
- Sauvegardez la base de données avant : `cp database/training.db database/training.db.backup`

## 📞 Support

Si vous avez des questions sur les traductions, créez une issue sur GitHub.
