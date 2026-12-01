#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/var/www/smkn1pakuanratu"
cd "$APP_DIR"

echo "==> 1. Pull latest code from Git..."
git pull origin main

echo "==> 2. Install workspace dependencies..."
npm ci --include=dev || npm install

echo "==> 3. Generate Prisma Client & sync schema..."
npm run prisma:generate
npm run prisma:push

echo "==> 4. Build backend & frontend..."
npm run build

echo "==> 5. Reload PM2 backend process..."
mkdir -p logs
pm2 startOrReload ecosystem.config.cjs --env production
pm2 save

echo "==> 6. Reload Nginx..."
sudo nginx -t && sudo systemctl reload nginx

echo "==> Deploy selesai! Cek status dengan: pm2 status"
