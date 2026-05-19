# 🚂 Panduan Deploy ke Railway.app

## 📋 Persiapan

### 1. Pastikan File Sudah Lengkap ✅
- ✅ `Dockerfile` - Sudah ada
- ✅ `railway.toml` - Sudah dibuat
- ✅ `package.json` - Sudah ada
- ✅ `credentials.json` - **PENTING: Jangan di-commit ke Git!**
- ✅ `.env` - **PENTING: Jangan di-commit ke Git!**

### 2. Buat Akun GitHub (Jika Belum Punya)
1. Buka https://github.com
2. Klik "Sign up"
3. Ikuti langkah pendaftaran

### 3. Buat Akun Railway
1. Buka https://railway.app
2. Klik "Login" atau "Start a New Project"
3. Login dengan GitHub (recommended)

---

## 🚀 Langkah Deploy

### STEP 1: Push Code ke GitHub

```bash
# 1. Inisialisasi Git (jika belum)
git init

# 2. Tambahkan semua file (kecuali yang di .gitignore)
git add .

# 3. Commit
git commit -m "Initial commit - WhatsApp Bot"

# 4. Buat repository di GitHub
# Buka https://github.com/new
# Nama: munculindatabotwa
# Visibility: Private (recommended)
# Jangan centang "Initialize with README"

# 5. Tambahkan remote
git remote add origin https://github.com/USERNAME/munculindatabotwa.git

# 6. Push ke GitHub
git branch -M main
git push -u origin main
```

**⚠️ PENTING:** Pastikan `.gitignore` sudah benar agar `credentials.json` dan `.env` tidak ter-upload!

---

### STEP 2: Deploy di Railway

#### A. Buat Project Baru
1. Login ke https://railway.app
2. Klik **"New Project"**
3. Pilih **"Deploy from GitHub repo"**
4. Pilih repository **munculindatabotwa**
5. Railway akan otomatis detect Dockerfile dan mulai build

#### B. Tunggu Build Selesai
- Railway akan build Docker image (3-5 menit)
- Lihat progress di tab "Deployments"
- Tunggu sampai status "Success" ✅

---

### STEP 3: Setup Environment Variables

1. **Buka Settings → Variables**
2. **Tambahkan variable berikut:**

```
SPREADSHEET_ID=your_spreadsheet_id_here
PORT=3000
```

**Cara mendapatkan SPREADSHEET_ID:**
- Buka Google Spreadsheet Anda
- Lihat URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
- Copy bagian `SPREADSHEET_ID`

3. **Klik "Add" untuk setiap variable**

---

### STEP 4: Upload credentials.json

**Opsi A: Via Railway Dashboard (MUDAH)**
1. Buka tab **"Settings"**
2. Scroll ke **"Shared Variables"**
3. Klik **"+ New Variable"**
4. Variable Name: `GOOGLE_CREDENTIALS`
5. Value: Copy-paste **seluruh isi** file `credentials.json` Anda
6. Klik "Add"

**Opsi B: Via Railway CLI**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Link project
railway link

# Upload credentials
railway variables set GOOGLE_CREDENTIALS="$(cat credentials.json)"
```

---

### STEP 5: Update Code untuk Baca Credentials dari Environment

Buka file `sheets.js` dan update bagian ini:

```javascript
// Sebelumnya:
const auth = new google.auth.GoogleAuth({
    keyFile: path.join(__dirname, 'credentials.json'),
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
});

// Ganti dengan:
const auth = new google.auth.GoogleAuth({
    credentials: process.env.GOOGLE_CREDENTIALS 
        ? JSON.parse(process.env.GOOGLE_CREDENTIALS)
        : require(path.join(__dirname, 'credentials.json')),
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
});
```

Commit dan push perubahan:
```bash
git add sheets.js
git commit -m "Update credentials untuk Railway"
git push
```

Railway akan otomatis re-deploy! 🎉

---

### STEP 6: Scan QR Code WhatsApp

1. **Buka Logs**
   - Di Railway dashboard, klik tab **"Deployments"**
   - Klik deployment yang aktif
   - Klik **"View Logs"**

2. **Lihat QR Code**
   - Scroll logs sampai menemukan QR code ASCII
   - Akan terlihat seperti kotak-kotak karakter

3. **Scan dengan WhatsApp**
   - Buka WhatsApp di HP
   - Tap menu (3 titik) → **Linked Devices**
   - Tap **"Link a Device"**
   - Scan QR code di logs Railway

4. **Tunggu Konfirmasi**
   - Logs akan menampilkan: `✅ Bot WhatsApp siap!`
   - Bot sekarang online! 🎉

---

## 🔄 Backup Session (Agar Tidak Scan QR Lagi)

### Cara 1: Jalankan Bot Lokal Dulu

```bash
# 1. Jalankan bot di komputer lokal
npm start

# 2. Scan QR code
# 3. Tunggu sampai tersambung

# 4. Stop bot (Ctrl+C)

# 5. Compress folder session
tar -czf wwebjs_auth.tar.gz .wwebjs_auth/

# 6. Upload ke Railway via Volume (berbayar)
# Atau simpan untuk restore nanti
```

### Cara 2: Download Session dari Railway

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login dan link
railway login
railway link

# SSH ke container (saat bot running)
railway run bash

# Compress session
tar -czf session.tar.gz .wwebjs_auth/

# Download (dari komputer lokal)
railway run cat session.tar.gz > session.tar.gz
```

---

## 🧪 Testing Bot

1. **Kirim pesan ke nomor bot WhatsApp**
2. **Format:** Kirim nomor HP (contoh: `081234567890`)
3. **Bot akan reply:**
   ```
   🔍 Mencari data...
   
   ✅ DATA DITEMUKAN
   
   📅 Periode: ...
   📆 Tanggal Pemasangan: ...
   👤 Nama: ...
   ...
   ```

---

## 📊 Monitor Bot

### Lihat Logs Real-time
1. Buka Railway dashboard
2. Tab **"Deployments"** → Klik deployment aktif
3. Tab **"Logs"**

### Lihat Metrics
1. Tab **"Metrics"**
2. Monitor CPU, Memory, Network usage

### Health Check
- Railway akan otomatis ping: `https://your-app.railway.app/health`
- Response: `{"status":"ok","uptime":123}`

---

## ⚠️ Troubleshooting

### Bot tidak muncul QR Code
**Solusi:**
```bash
# Lihat logs lengkap
railway logs

# Pastikan tidak ada error
# Cek apakah Chromium terinstall dengan benar
```

### Error: "Cannot find module 'credentials.json'"
**Solusi:**
- Pastikan `GOOGLE_CREDENTIALS` sudah di-set di Environment Variables
- Update code `sheets.js` seperti di STEP 5

### Bot disconnect setelah beberapa waktu
**Solusi:**
- Railway free tier tidak sleep (berbeda dengan Render)
- Tapi session bisa expire, perlu scan QR lagi
- Gunakan Volume untuk persistent storage (berbayar)

### Error: "ECONNREFUSED" atau "Network error"
**Solusi:**
```bash
# Restart deployment
railway restart

# Atau redeploy
git commit --allow-empty -m "Trigger redeploy"
git push
```

### Session hilang setelah redeploy
**Solusi:**
- Railway free tier tidak punya persistent storage
- Setiap redeploy akan reset container
- **Opsi 1:** Upgrade ke Railway Pro ($5/month) untuk Volume
- **Opsi 2:** Backup session dan restore manual
- **Opsi 3:** Scan QR lagi setiap redeploy

---

## 💰 Biaya Railway

### Free Tier
- ✅ $5 credit/bulan
- ✅ Cukup untuk bot kecil-menengah
- ✅ Tidak sleep (always on)
- ❌ Tidak ada persistent storage

### Pro Tier ($5/month)
- ✅ $5 credit + $5 usage
- ✅ Persistent Volume (untuk simpan session)
- ✅ Priority support
- ✅ Custom domain

**Estimasi Usage Bot WhatsApp:**
- CPU: ~$0.50/month
- Memory: ~$1/month
- Network: ~$0.20/month
- **Total: ~$1.70/month** (masih dalam free $5 credit!)

---

## 🎯 Tips & Best Practices

### 1. Monitoring
```bash
# Install Railway CLI untuk monitoring mudah
railway logs --follow
```

### 2. Auto Restart
- Railway sudah auto-restart jika bot crash
- Config di `railway.toml` sudah diset

### 3. Backup Session Berkala
```bash
# Buat cron job untuk backup session
# Simpan di Google Drive atau Dropbox
```

### 4. Update Code
```bash
# Setiap update code, push ke GitHub
git add .
git commit -m "Update feature X"
git push

# Railway akan auto-deploy!
```

### 5. Environment Variables
- Jangan hardcode credentials di code
- Selalu gunakan environment variables
- Gunakan `.env` untuk development lokal

---

## 🆘 Butuh Bantuan?

### Railway Support
- Discord: https://discord.gg/railway
- Docs: https://docs.railway.app

### WhatsApp Web.js
- GitHub: https://github.com/pedroslopez/whatsapp-web.js
- Docs: https://wwebjs.dev

---

## ✅ Checklist Deployment

- [ ] Code sudah di-push ke GitHub
- [ ] Project Railway sudah dibuat
- [ ] Environment variables sudah di-set
- [ ] `GOOGLE_CREDENTIALS` sudah di-upload
- [ ] Bot sudah build success
- [ ] QR code sudah di-scan
- [ ] Bot sudah reply pesan test
- [ ] Logs tidak ada error

**Selamat! Bot WhatsApp Anda sudah online di Railway! 🎉**

---

## 📞 Support

Jika ada masalah, cek:
1. Logs Railway
2. Environment variables
3. Google Sheets API permissions
4. WhatsApp connection status

**Happy Coding! 🚀**
