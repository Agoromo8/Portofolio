# Étape 1: Build l'application
FROM node:20-alpine AS builder

WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm ci

# Copier tout le code source
COPY . .

# Build l'application Vite
RUN npm run build

# Étape 2: Serveur de production
FROM node:20-alpine

WORKDIR /app

# Installer un serveur HTTP léger pour servir les fichiers statiques
RUN npm install -g serve

# Copier les fichiers buildés depuis l'étape 1
COPY --from=builder /app/dist ./dist

# Exposer le port 3000
EXPOSE 3000

# Commande pour démarrer l'application
CMD ["serve", "-s", "dist", "-l", "3000"]
