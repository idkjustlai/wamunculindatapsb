# Panduan Deploy Bot WhatsApp

Bot WhatsApp ini bisa di-deploy ke beberapa platform gratis. Berikut panduannya:

## ⚠️ PENTING: Masalah QR Code di Cloud

Bot WhatsApp memerlukan scan QR code untuk login pertama kali. Di platform cloud, ada beberapa cara mengatasi ini:

### Solusi 1: Login Lokal Dulu, Upload Session
1. Jalankan bot di komputer lokal sampai tersambung
2. Folder `.wwebjs_auth` akan terbuat (berisi session login)
3. Upload folder ini ke cloud (via Git atau manual)
4. Bot akan otomatis login tanpa QR code

### Solusi 2: Gunakan VPS dengan GUI
Gunakan VPS yang punya akses GUI/VNC untuk scan QR code pertama kali.

---

## 🚀 Deploy ke Render.com (RECOMMENDED)

### Kelebihan:
- ✅ Gratis 750 jam/bulan
- ✅ Support Docker
- ✅ Persistent storage (berbayar)
- ✅ Auto restart

### Langkah-langkah:

1. **Buat akun di [Render.com](https://render.com)**

2. **Push code ke GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/username/wa-bot.git
   git push -u origin main
   ```

3. **Buat Web Service di Render**
   - Klik "New +" → "Web Service"
   - Connect repository GitHub Anda
   - Pilih repository bot
   - Settings:
     - Name: `wa-bot-spreadsheet`
     - Environment: `Docker`
     - Plan: `Free`
   
4. **Set Environment Variables**
   - `SPREADSHEET_ID`: ID spreadsheet Anda
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL`: Email service account
   - `BOT_PREFIX`: !cari

5. **Upload credentials.json**
   - Buat Secret File di Render
   - Name: `credentials.json`
   - Contents: Paste isi file credentials.json Anda

6. **Deploy**
   - Klik "Create Web Service"
   - Tunggu build selesai

7. **Scan QR Code (Pertama Kali)**
   - Buka Logs di Render dashboard
   - QR code akan muncul di logs
   - Scan dengan WhatsApp

---

## 🚂 Deploy ke Railway.app

### Kelebihan:
- ✅ Gratis $5 credit/bulan
- ✅ Support Docker
- ✅ Mudah digunakan

### Langkah-langkah:

1. **Buat akun di [Railway.app](https://railway.app)**

2. **Push code ke GitHub** (sama seperti di atas)

3. **Deploy dari GitHub**
   - Klik "New Project"
   - Pilih "Deploy from GitHub repo"
   - Pilih repository Anda
   - Railway akan auto-detect Dockerfile

4. **Set Environment Variables**
   - Buka Settings → Variables
   - Tambahkan:
     - `SPREADSHEET_ID`
     - `GOOGLE_SERVICE_ACCOUNT_EMAIL`
     - `BOT_PREFIX`

5. **Upload credentials.json**
   - Gunakan Railway CLI atau manual upload

6. **Deploy & Scan QR**
   - Railway akan auto-deploy
   - Buka Logs untuk lihat QR code
   - Scan dengan WhatsApp

---

## 🔧 Deploy ke VPS (DigitalOcean, Linode, dll)

### Kelebihan:
- ✅ Full control
- ✅ Persistent storage
- ✅ Bisa install GUI untuk scan QR

### Langkah-langkah:

1. **Setup VPS**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   
   # Install dependencies untuk Puppeteer
   sudo apt install -y chromium-browser
   ```

2. **Clone & Setup**
   ```bash
   git clone https://github.com/username/wa-bot.git
   cd wa-bot
   npm install
   ```

3. **Setup Environment**
   ```bash
   cp .env.example .env
   nano .env  # Edit dengan konfigurasi Anda
   ```

4. **Upload credentials.json**
   ```bash
   # Upload via SCP dari komputer lokal
   scp credentials.json user@your-vps-ip:/path/to/bot/
   ```

5. **Jalankan dengan PM2**
   ```bash
   # Install PM2
   sudo npm install -g pm2
   
   # Jalankan bot
   pm2 start index.js --name wa-bot
   
   # Auto start on reboot
   pm2 startup
   pm2 save
   ```

6. **Lihat Logs & Scan QR**
   ```bash
   pm2 logs wa-bot
   # QR code akan muncul, scan dengan WhatsApp
   ```

---

## 📱 Alternatif: Heroku (Tidak Gratis Lagi)

Heroku sudah tidak menyediakan free tier sejak November 2022.

---

## 🔐 Upload Session untuk Skip QR Code

Jika sudah pernah login di lokal:

1. **Compress folder session**
   ```bash
   tar -czf wwebjs_auth.tar.gz .wwebjs_auth/
   ```

2. **Upload ke cloud**
   - Render: Gunakan Persistent Disk
   - Railway: Upload via CLI
   - VPS: Upload via SCP

3. **Extract di cloud**
   ```bash
   tar -xzf wwebjs_auth.tar.gz
   ```

4. **Restart bot**
   Bot akan otomatis login tanpa QR code

---

## 🆘 Troubleshooting

### Bot tidak bisa scan QR di cloud
- Gunakan solusi upload session (lihat di atas)
- Atau gunakan VPS dengan GUI/VNC

### Bot mati setelah beberapa waktu
- Pastikan menggunakan PM2 atau Docker restart policy
- Render free tier akan sleep setelah 15 menit tidak ada traffic

### Chromium error di Docker
- Pastikan Dockerfile sudah install semua dependencies
- Gunakan `--no-sandbox` flag di Puppeteer (sudah ada di code)

### Session hilang setelah restart
- Gunakan persistent storage/volume
- Atau backup session secara berkala

---

## 💡 Tips

1. **Backup session berkala** untuk menghindari scan QR ulang
2. **Monitor logs** untuk memastikan bot berjalan normal
3. **Gunakan webhook** untuk notifikasi jika bot down
4. **Set auto-restart** untuk handle crash otomatis

---

## 📊 Perbandingan Platform

| Platform | Gratis | Persistent Storage | Mudah Deploy | QR Code |
|----------|--------|-------------------|--------------|---------|
| Render   | ✅ 750h | ❌ (berbayar) | ✅ | ⚠️ Via logs |
| Railway  | ✅ $5 | ✅ | ✅ | ⚠️ Via logs |
| VPS      | ❌ | ✅ | ⚠️ | ✅ Mudah |
| Replit   | ✅ | ⚠️ | ✅ | ❌ Sulit |

**Rekomendasi**: 
- **Pemula**: Railway.app (paling mudah)
- **Production**: VPS (paling stabil)
- **Budget**: Render.com (gratis terbanyak)
