# Panduan Deploy ke VPS (Ubuntu / Debian)
**Website Profil Resmi & CMS SMKN 1 Pakuan Ratu**

Panduan ini menggunakan stack production: **Nginx** (reverse proxy + SSL), **PM2** (process manager Node.js), **MySQL 8**, dan **Backblaze B2** (Object Storage).

---

## 1. Persiapan Server VPS (Ubuntu 22.04 / 24.04)

Login via SSH ke VPS lalu instal paket dasar:

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl nginx mysql-server certbot python3-certbot-nginx

# Instal Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Instal PM2 secara global
sudo npm install -g pm2
```

---

## 2. Siapkan Database MySQL

Masuk ke MySQL dan buat database serta user khusus aplikasi (ganti `PASSWORD_KUAT_ANDA` dengan sandi acak yang kuat):

```bash
sudo mysql
```

```sql
CREATE DATABASE smkn1pakuanratu CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'smkn1_user'@'localhost' IDENTIFIED BY 'PASSWORD_KUAT_ANDA';
GRANT ALL PRIVILEGES ON smkn1pakuanratu.* TO 'smkn1_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

---

## 3. Clone Repository & Konfigurasi `.env`

```bash
sudo mkdir -p /var/www/smkn1pakuanratu
sudo chown -R $USER:$USER /var/www/smkn1pakuanratu
git clone https://github.com/RYNIXULL/profile-smkn-1-pakuan-ratu.git /var/www/smkn1pakuanratu
cd /var/www/smkn1pakuanratu

cp .env.example .env
nano .env
```

Isi `.env` di VPS dengan konfigurasi production (buat `JWT_SECRET` dan `COOKIE_SECRET` acak minimal 32 karakter menggunakan `openssl rand -hex 32`):

```env
NODE_ENV=production
PORT=5000

DATABASE_URL="mysql://smkn1_user:PASSWORD_KUAT_ANDA@localhost:3306/smkn1pakuanratu"

JWT_SECRET=ISI_DENGAN_RANDOM_HEX_MIN_32_KARAKTER
SESSION_SECRET=ISI_DENGAN_RANDOM_HEX_MIN_32_KARAKTER
COOKIE_SECRET=ISI_DENGAN_RANDOM_HEX_MIN_32_KARAKTER
TOKEN_EXPIRES_IN=1d
REFRESH_TOKEN_EXPIRES_IN=7d

FRONTEND_URL="https://domain-sekolah-anda.sch.id"
BACKEND_URL="https://domain-sekolah-anda.sch.id"

STORAGE_DRIVER=s3
UPLOAD_MAX_FILE_SIZE=5242880

S3_ENDPOINT=https://s3.us-east-005.backblazeb2.com
S3_REGION=us-east-005
S3_BUCKET=smkn1pakuanratu
S3_PUBLIC_URL=https://f005.backblazeb2.com/file/smkn1pakuanratu
S3_PRIVATE_BUCKET=true
S3_ACCESS_KEY_ID=ISI_APPLICATION_KEY_ID_SCOPED_ANDA
S3_SECRET_ACCESS_KEY=ISI_APPLICATION_KEY_SECRET_ANDA
```

---

## 4. Instalasi, Migrasi Database & Build

```bash
cd /var/www/smkn1pakuanratu
npm install
npm run prisma:generate
npm run prisma:push

# Isi data awal (hanya sekali saat deploy pertama)
npm run prisma:seed

# Build backend (TypeScript) dan frontend (Vite)
npm run build
```

---

## 5. Jalankan Backend dengan PM2

```bash
mkdir -p logs
pm2 start ecosystem.config.cjs --env production
pm2 save
pm2 startup
```
*(Jalankan perintah `sudo ...` yang muncul dari output `pm2 startup` agar backend otomatis menyala saat VPS reboot).*

Cek status backend:
```bash
pm2 status
curl http://127.0.0.1:5000/api/health
```

---

## 6. Konfigurasi Nginx & SSL HTTPS (Certbot)

```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/smkn1pakuanratu
# Edit server_name sesuai domain Anda
sudo nano /etc/nginx/sites-available/smkn1pakuanratu

sudo ln -s /etc/nginx/sites-available/smkn1pakuanratu /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx

# Pasang sertifikat SSL gratis Let's Encrypt
sudo certbot --nginx -d domain-sekolah-anda.sch.id -d www.domain-sekolah-anda.sch.id
```

---

## 7. Update / Redeploy di Masa Depan

Setiap kali ada pembaruan kode di GitHub, cukup jalankan di VPS:

```bash
cd /var/www/smkn1pakuanratu
chmod +x deploy/deploy.sh
./deploy/deploy.sh
```
