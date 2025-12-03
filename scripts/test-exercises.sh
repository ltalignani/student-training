#!/bin/bash

# Script de test pour vérifier que tous les exercices fonctionnent correctement
# Usage: ./scripts/test-exercises.sh

echo "🧪 TEST DES EXERCICES - SEMAINES 1-3"
echo "===================================="
echo ""

# Couleurs
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Répertoire de test
TEST_DIR="user_terminals/test_validation"

echo "📁 Préparation de l'environnement de test..."
rm -rf "$TEST_DIR"
mkdir -p "$TEST_DIR"

echo ""
echo "🔧 Initialisation des fichiers pour tous les exercices..."
node scripts/initialize-exercise-files.js > /dev/null 2>&1

echo ""
echo "📊 Vérification des fichiers créés:"
echo ""

# Fonction de test
test_file() {
  local file=$1
  local exercise=$2
  if [ -f "user_terminals/test/$file" ]; then
    echo -e "${GREEN}✅${NC} Ex $exercise: $file existe"
    return 0
  else
    echo -e "${RED}❌${NC} Ex $exercise: $file MANQUANT"
    return 1
  fi
}

test_dir() {
  local dir=$1
  local exercise=$2
  if [ -d "user_terminals/test/$dir" ]; then
    echo -e "${GREEN}✅${NC} Ex $exercise: $dir/ existe"
    return 0
  else
    echo -e "${RED}❌${NC} Ex $exercise: $dir/ MANQUANT"
    return 1
  fi
}

# Tests Semaine 2
echo "Semaine 2 - Manipulation de fichiers:"
test_file "data.txt" "13"
test_dir "backup" "13"
test_file "oldname.txt" "14"
test_file "temp.txt" "15"
test_dir "project" "16"
test_file "project/file1.txt" "16"
test_file "message.txt" "18"
test_file "log.txt" "19"
test_file "fichier.txt" "20"
test_file "script.sh" "21"
test_file "data.csv" "22"
test_file "app.log" "23"
test_file "error.log" "23"
test_file "access.log" "23"
test_dir "temp_dir" "24"

echo ""
echo "Semaine 3 - Pipes et Redirections:"
test_file "fichier.txt" "27"
test_file "names.txt" "28"
test_file "duplicates.txt" "29"
test_file "longfile.txt" "30"
test_file "countme.txt" "31"

echo ""
echo "📝 Vérification du contenu des fichiers critiques:"
echo ""

# Vérifier log.txt contient ERROR
if grep -q "ERROR" user_terminals/test/log.txt 2>/dev/null; then
  echo -e "${GREEN}✅${NC} log.txt contient 'ERROR'"
else
  echo -e "${RED}❌${NC} log.txt ne contient PAS 'ERROR'"
fi

# Vérifier data.csv est un CSV
if grep -q "," user_terminals/test/data.csv 2>/dev/null; then
  echo -e "${GREEN}✅${NC} data.csv est un fichier CSV valide"
else
  echo -e "${RED}❌${NC} data.csv n'est PAS un CSV valide"
fi

# Vérifier names.txt a plusieurs lignes
line_count=$(wc -l < user_terminals/test/names.txt 2>/dev/null)
if [ "$line_count" -ge 5 ]; then
  echo -e "${GREEN}✅${NC} names.txt contient $line_count lignes"
else
  echo -e "${RED}❌${NC} names.txt ne contient que $line_count lignes"
fi

# Vérifier longfile.txt a 20 lignes
line_count=$(wc -l < user_terminals/test/longfile.txt 2>/dev/null)
if [ "$line_count" -eq 20 ]; then
  echo -e "${GREEN}✅${NC} longfile.txt contient exactement 20 lignes"
else
  echo -e "${YELLOW}⚠️${NC}  longfile.txt contient $line_count lignes (attendu: 20)"
fi

echo ""
echo "🔍 Test des validations SQL:"
echo ""

# Vérifier les validations dans la base de données
echo "Ex 10 (cd ~):"
sqlite3 database/training.db "SELECT validation_data FROM exercises WHERE id = 10;" | grep -q "cd~" && echo -e "${GREEN}✅${NC} Validation corrigée" || echo -e "${RED}❌${NC} Validation non corrigée"

echo "Ex 11 (mkdir data scripts results):"
sqlite3 database/training.db "SELECT validation_data FROM exercises WHERE id = 11;" | grep -q "data.*scripts.*results" && echo -e "${GREEN}✅${NC} Validation corrigée" || echo -e "${RED}❌${NC} Validation non corrigée"

echo "Ex 12 (man ls):"
sqlite3 database/training.db "SELECT validation_data FROM exercises WHERE id = 12;" | grep -q "man.*ls" && echo -e "${GREEN}✅${NC} Validation corrigée" || echo -e "${RED}❌${NC} Validation non corrigée"

echo ""
echo "📈 STATISTIQUES FINALES:"
echo ""

total_files=$(ls -1 user_terminals/test/ 2>/dev/null | wc -l | tr -d ' ')
echo "Fichiers/répertoires créés: $total_files"

total_exercises=$(sqlite3 database/training.db "SELECT COUNT(*) FROM exercises WHERE week_number IN (1,2,3);")
echo "Exercices semaines 1-3: $total_exercises"

exercises_with_files=17
echo "Exercices nécessitant des fichiers: $exercises_with_files"

echo ""
echo "===================================="
echo -e "${GREEN}✅ Tests terminés !${NC}"
echo ""
echo "📌 PROCHAINES ÉTAPES:"
echo "  1. Redémarrer le serveur: npm start"
echo "  2. Se connecter sur http://localhost:3000"
echo "  3. Tester manuellement les exercices 10, 13, 19"
echo ""
