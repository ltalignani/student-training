# Dockerfile pour Formation Bash & SLURM
# Base Debian pour meilleure compatibilité avec modules natifs
FROM node:18-slim

# Métadonnées
LABEL maintainer="Formation Bash & SLURM"
LABEL description="Système de formation interactif Bash et SLURM"

# Installer les dépendances système
# Modules natifs nécessaires : node-pty, sqlite3, bcrypt
RUN apt-get update && apt-get install -y \
    bash \
    python3 \
    python3-dev \
    make \
    g++ \
    gcc \
    sqlite3 \
    libsqlite3-dev \
    git \
    wget \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Créer le répertoire de l'application
WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Configurer npm pour forcer la compilation native
ENV npm_config_build_from_source=true

# Installer les dépendances Node.js
# Tous les modules natifs seront compilés depuis les sources
RUN npm ci --omit=dev || npm install --omit=dev

# Copier le reste de l'application (sans node_modules grâce à .dockerignore)
COPY . .

# Rebuild des modules natifs pour être sûr de la compatibilité architecture
RUN npm rebuild better-sqlite3 --build-from-source

# Créer les répertoires nécessaires
RUN mkdir -p database user_terminals sessions

# Initialiser la base de données avec tous les exercices (150 total)
RUN node scripts/init-all-exercises.js

# Exposer le port
EXPOSE 3000

# Variables d'environnement par défaut
ENV NODE_ENV=production
ENV PORT=3000

# Healthcheck pour Docker
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000', (r) => r.statusCode === 200 ? process.exit(0) : process.exit(1))"

# Volume pour la persistance de la base de données
VOLUME ["/app/database", "/app/user_terminals"]

# Démarrer l'application
CMD ["node", "server.js"]
