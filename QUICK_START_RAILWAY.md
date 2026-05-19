# ⚡ Quick Start - Deploy ke Railway.app

## 🎯 Ringkasan Singkat (5 Menit)

### 1️⃣ Push ke GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/munculindatabotwa.git
git push -u origin main
```

### 2️⃣ Deploy di Railway
1. Buka https://railway.app
2. Login dengan GitHub
3. Klik **"New Project"** → **"Deploy from GitHub repo"**
4. Pilih repository **munculindatabotwa**
5. Tunggu build selesai ✅

### 3️⃣ Set Environment Variables
Di Railway Dashboard → **Settings** → **Variables**, tambahkan:

```
SPREADSHEET_ID=your_spreadsheet_id_here
PORT=3000
```

### 4️⃣ Upload Credentials
**Variable Name:** `GOOGLE_CREDENTIALS`  
**Value:** Copy-paste seluruh isi file `credentials.json`

### 5️⃣ Scan QR Code
1. Buka **Deployments** → **View Logs**
2. Cari QR code di logs
3. Scan dengan WhatsApp → **Linked Devices** → **Link a Device**
4. Tunggu pesan: `✅ Bot WhatsApp siap!`

### 6️⃣ Test Bot
Kirim nomor HP ke bot WhatsApp (contoh: `081234567890`)

---

## 🔧 Cara Mendapatkan SPREADSHEET_ID

Buka Google Spreadsheet Anda, lihat URL:
```
https://docs.google.com/spreadsheets/d/1a2b3c4d5e6f7g8h9i0j/edit
                                      ^^^^^^^^^^^^^^^^^^^^
                                      Ini SPREADSHEET_ID
```

---

## ⚠️ Troubleshooting Cepat

### QR Code tidak muncul?
```bash
railway logs
```
Cek error di logs

### Bot disconnect?
Scan QR lagi (session hilang setiap redeploy di free tier)

### Error credentials?
Pastikan `GOOGLE_CREDENTIALS` sudah di-set dengan benar

---

## 📚 Dokumentasi Lengkap
Lihat file **RAILWAY_DEPLOY.md** untuk panduan detail!

---

**Selamat! Bot Anda akan online dalam 5 menit! 🚀**
