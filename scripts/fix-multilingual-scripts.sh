#!/bin/bash
# Script pour retirer les champs multilingues des scripts d'exercices
# Car le schéma DB actuel ne les supporte pas

echo "🔧 Correction des scripts pour retirer les champs multilingues..."

# Fichiers à corriger
FILES=(
    "scripts/add-30-exercises-per-week.js"
    "scripts/add-weeks-2-3.js"
)

for FILE in "${FILES[@]}"; do
    if [ -f "$FILE" ]; then
        echo "   Traitement de $FILE..."

        # Supprimer les lignes avec _en (anglais)
        sed -i.bak '/title_en:/d; /desc_en:/d; /instructions_en:/d; /hints_en:/d' "$FILE"

        echo "   ✅ $FILE corrigé"
    else
        echo "   ⚠️  $FILE non trouvé"
    fi
done

echo ""
echo "✅ Correction terminée !"
echo "   Les fichiers .bak contiennent les versions originales"
