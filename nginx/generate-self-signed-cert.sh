#!/bin/bash

# Script pour générer des certificats SSL auto-signés
# Pour développement/test uniquement
# En production, utilisez Let's Encrypt

DOMAIN="student-training.net.mivegec.fr"
CERT_DIR="./ssl"
DAYS_VALID=365

echo "==================================================================="
echo "Génération de certificats SSL auto-signés pour $DOMAIN"
echo "==================================================================="
echo ""
echo "ATTENTION: Ces certificats sont pour DEV/TEST uniquement!"
echo "En production, utilisez Let's Encrypt (voir docker-compose.yml)"
echo ""

# Créer le répertoire si nécessaire
mkdir -p "$CERT_DIR"

# Générer la clé privée et le certificat
openssl req -x509 -nodes -days $DAYS_VALID -newkey rsa:2048 \
    -keyout "$CERT_DIR/self-signed.key" \
    -out "$CERT_DIR/self-signed.crt" \
    -subj "/C=FR/ST=Occitanie/L=Montpellier/O=MIVEGEC/OU=Formation/CN=$DOMAIN" \
    -addext "subjectAltName=DNS:$DOMAIN,DNS:www.$DOMAIN"

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Certificats générés avec succès dans $CERT_DIR/"
    echo ""
    echo "Fichiers créés:"
    echo "  - $CERT_DIR/self-signed.key  (clé privée)"
    echo "  - $CERT_DIR/self-signed.crt  (certificat)"
    echo ""
    echo "Pour utiliser ces certificats, démarrez avec:"
    echo "  docker-compose up -d"
    echo ""
    echo "AVERTISSEMENT: Les navigateurs afficheront un avertissement de sécurité"
    echo "car ces certificats ne sont pas signés par une autorité reconnue."
else
    echo ""
    echo "❌ Erreur lors de la génération des certificats"
    exit 1
fi
