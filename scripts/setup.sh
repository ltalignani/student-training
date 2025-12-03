#!/bin/bash

set -e

echo "========================================"
echo "  Formation Bash & SLURM - Installation"
echo "========================================"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé!"
    echo "   Veuillez installer Node.js depuis https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 14 ]; then
    echo "❌ Node.js version 14 ou supérieure est requise"
    echo "   Version actuelle: $(node --version)"
    exit 1
fi

echo "✓ Node.js $(node --version) détecté"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé!"
    exit 1
fi

echo "✓ npm $(npm --version) détecté"
echo ""

# Check and fix npm cache permissions (common issue on macOS)
if [ -d "$HOME/.npm" ]; then
    ROOT_FILES=$(find "$HOME/.npm" -user root 2>/dev/null | wc -l | tr -d ' ')
    if [ ! -w "$HOME/.npm" ] || [ "$ROOT_FILES" -gt 0 ]; then
        echo "⚠️  Problème de permissions npm détecté ($ROOT_FILES fichiers root)"
        echo "   Pour corriger, exécutez cette commande manuellement:"
        echo ""
        echo "   sudo chown -R \$(id -u):\$(id -g) \"$HOME/.npm\""
        echo ""
        echo "   Puis relancez ce script."
        echo ""
        exit 1
    fi
fi

# Install dependencies
echo "📦 Installation des dépendances..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Échec de l'installation des dépendances"
    exit 1
fi

echo "✓ Dépendances installées"
echo ""

# Create necessary directories
echo "📁 Création des répertoires..."
mkdir -p database
mkdir -p user_terminals
mkdir -p sessions

echo "✓ Répertoires créés"
echo ""

# Initialize database
echo "🗄️  Initialisation de la base de données..."
node scripts/seed-exercises.js

if [ $? -ne 0 ]; then
    echo "❌ Échec de l'initialisation de la base de données"
    exit 1
fi

echo "✓ Base de données initialisée"
echo ""

# Seed advanced exercises
echo "📚 Ajout des exercices avancés..."
node scripts/seed-advanced-exercises.js

if [ $? -ne 0 ]; then
    echo "❌ Échec de l'ajout des exercices avancés"
    exit 1
fi

echo "✓ Exercices avancés ajoutés"
echo ""

echo "========================================"
echo "  ✅ Installation terminée avec succès!"
echo "========================================"
echo ""
echo "Pour démarrer le serveur:"
echo "  npm start"
echo ""
echo "Le serveur sera accessible à:"
echo "  http://localhost:3000"
echo ""
echo "Pour le développement (avec auto-reload):"
echo "  npm run dev"
echo ""
