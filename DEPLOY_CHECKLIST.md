# ✅ Checklist Deploy ke Railway.app

## 📦 Persiapan File (Sudah Selesai ✅)

- [x] `Dockerfile` - Konfigurasi Docker
- [x] `railway.toml` - Konfigurasi Railway
- [x] `package.json` - Dependencies
- [x] `.gitignore` - Ignore credentials
- [x] `sheets.js` - Support environment variables
- [x] `README.md` - Dokumentasi
- [x] `.env.example` - Template environment

## 🚀 Langkah Deploy (Ikuti Urutan Ini)

### 1. Persiapan GitHub
- [ ] Punya akun GitHub
- [ ] Buat repository baru (Private recommended)
- [ ] Repository name: `munculindatabotwa`

### 2. Push Code ke GitHub
```bash
git init
git add .
git commit -m "Initial commit - WhatsApp Bot"
git remote add origin https://github.com/USERNAME/munculindatabotwa.git
git branch -M main
git push -u origin main
```

- [ ] Code sudah di-push ke GitHub
- [ ] Pastikan `credentials.json` TIDAK ter-upload (cek .gitignore)

### 3. Setup Railway
- [ ] Buat akun di https://railway.app
- [ ] Login dengan GitHub
- [ ] Klik "New Project"
- [ ] Pilih "Deploy from GitHub repo"
- [ ] Pilih repository `munculindatabotwa`

### 4. Tunggu Build
- [ ] Build Docker image selesai (3-5 menit)
- [ ] Status deployment: Success ✅
- [ ] Tidak ada error di logs

### 5. Set Environment Variables

Di Railway Dashboard → Settings → Variables:

- [ ] `SPREADSHEET_ID` = (ID dari URL spreadsheet)
- [ ] `PORT` = 3000
- [ ] `GOOGLE_CREDENTIALS` = (Copy-paste isi credentials.json)

**Cara copy credentials.json:**
```bash
# Windows
type credentials.json | clip

# Mac/Linux
cat credentials.json | pbcopy
```

### 6. Redeploy (Setelah Set Variables)
- [ ] Railway otomatis redeploy
- [ ] Atau manual: Settings → Redeploy

### 7. Scan QR Code WhatsApp
- [ ] Buka Deployments → View Logs
- [ ] Cari QR code di logs (kotak-kotak ASCII)
- [ ] Buka WhatsApp → Menu → Linked Devices
- [ ] Tap "Link a Device"
- [ ] Scan QR code dari logs
- [ ] Tunggu pesan: `✅ Bot WhatsApp siap!`

### 8. Testing
- [ ] Kirim nomor HP ke bot (contoh: 081234567890)
- [ ] Bot reply: `🔍 Mencari data...`
- [ ] Bot tampilkan data lengkap
- [ ] Semua field tampil dengan benar

### 9. Monitoring
- [ ] Cek logs tidak ada error
- [ ] Test health check: `https://your-app.railway.app/health`
- [ ] Response: `{"status":"ok","uptime":123}`

## 🎯 Setelah Deploy

### Backup Session (Optional)
- [ ] Download folder `.wwebjs_auth` dari Railway
- [ ] Simpan untuk restore jika perlu

### Update Code
```bash
# Setiap update:
git add .
git commit -m "Update feature X"
git push

# Railway akan auto-deploy!
```

### Monitor Usage
- [ ] Cek Railway dashboard untuk usage
- [ ] Free tier: $5 credit/bulan
- [ ] Estimasi bot: ~$1.70/bulan

## ⚠️ Troubleshooting

### Build Failed
- [ ] Cek Dockerfile syntax
- [ ] Cek package.json dependencies
- [ ] Lihat error di build logs

### QR Code Tidak Muncul
- [ ] Cek logs lengkap: `railway logs`
- [ ] Pastikan Chromium terinstall (dari Dockerfile)
- [ ] Cek tidak ada error Puppeteer

### Bot Tidak Reply
- [ ] Pastikan bot sudah scan QR dan connected
- [ ] Cek logs untuk error
- [ ] Pastikan SPREADSHEET_ID benar
- [ ] Cek Google Sheets API permissions

### Session Hilang Setelah Redeploy
- [ ] Normal di Railway free tier (no persistent storage)
- [ ] Scan QR lagi
- [ ] Atau upgrade ke Pro untuk Volume

## 📞 Butuh Bantuan?

1. **Baca dokumentasi:**
   - [QUICK_START_RAILWAY.md](QUICK_START_RAILWAY.md) - Panduan singkat
   - [RAILWAY_DEPLOY.md](RAILWAY_DEPLOY.md) - Panduan lengkap
   - [README.md](README.md) - Dokumentasi project

2. **Cek logs:**
   ```bash
   railway logs
   ```

3. **Railway Support:**
   - Discord: https://discord.gg/railway
   - Docs: https://docs.railway.app

## 🎉 Selesai!

Jika semua checklist sudah ✅, bot Anda sudah online dan siap digunakan!

**Selamat! 🚀**

---

**Estimasi Waktu Total: 10-15 menit**
