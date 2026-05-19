# 🤖 WhatsApp Bot - Google Spreadsheet Data Lookup

Bot WhatsApp yang otomatis mencari dan menampilkan data dari Google Spreadsheet berdasarkan nomor HP.

## ✨ Fitur

- ✅ Pencarian otomatis berdasarkan nomor HP
- ✅ Support multiple sheets dalam satu spreadsheet
- ✅ Normalisasi nomor HP otomatis (08xxx, 628xxx, 8xxx)
- ✅ Response format yang rapi dengan emoji
- ✅ Health check endpoint untuk monitoring
- ✅ Auto-restart jika crash
- ✅ Docker support untuk deployment mudah

## 📊 Data yang Ditampilkan

Bot akan menampilkan informasi berikut:
- 📅 Periode
- 📆 Tanggal Pemasangan
- 👤 Nama
- 🔐 Nama Secret
- 📱 Nomor HP
- 💰 Biaya
- 📍 GMaps (jika tersedia)
- 🔢 SN (jika tersedia)
- 🔧 Teknisi (jika tersedia)
- 📋 Sheet Name

## 🚀 Quick Start

### Lokal Development

1. **Clone repository**
   ```bash
   git clone https://github.com/USERNAME/munculindatabotwa.git
   cd munculindatabotwa
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment**
   ```bash
   cp .env.example .env
   # Edit .env dengan konfigurasi Anda
   ```

4. **Tambahkan credentials.json**
   - Download dari Google Cloud Console
   - Letakkan di root folder project

5. **Jalankan bot**
   ```bash
   npm start
   ```

6. **Scan QR code**
   - QR code akan muncul di terminal
   - Scan dengan WhatsApp

### Deploy ke Railway.app

Lihat panduan lengkap di:
- **Quick Start:** [QUICK_START_RAILWAY.md](QUICK_START_RAILWAY.md)
- **Panduan Detail:** [RAILWAY_DEPLOY.md](RAILWAY_DEPLOY.md)

## 📋 Requirements

- Node.js 18+
- Google Cloud Service Account dengan akses ke Google Sheets API
- WhatsApp account

## 🔧 Konfigurasi

### Environment Variables

```env
SPREADSHEET_ID=your_spreadsheet_id
PORT=3000
GOOGLE_CREDENTIALS={"type":"service_account",...}  # Untuk cloud deployment
```

### Google Sheets Format

Bot membaca kolom berikut:
- **Kolom C:** Periode
- **Kolom D:** Tanggal Pemasangan
- **Kolom E:** Nama
- **Kolom F:** Nama Secret
- **Kolom G:** Nomor HP (untuk pencarian)
- **Kolom H:** Biaya
- **Kolom M:** GMaps
- **Kolom N:** SN
- **Kolom S:** Teknisi

## 📱 Cara Menggunakan Bot

1. Kirim nomor HP ke bot WhatsApp
2. Format yang didukung:
   - `081234567890`
   - `628123456789`
   - `8123456789`
   - `+628123456789`
3. Bot akan otomatis mencari dan menampilkan data

## 🏗️ Struktur Project

```
munculindatabotwa/
├── index.js              # Main bot logic
├── sheets.js             # Google Sheets integration
├── keep-alive.js         # Health check server
├── Dockerfile            # Docker configuration
├── railway.toml          # Railway configuration
├── package.json          # Dependencies
├── .env                  # Environment variables (local)
├── .gitignore           # Git ignore rules
├── credentials.json      # Google service account (local)
└── README.md            # This file
```

## 🔒 Security

- ⚠️ **JANGAN** commit `credentials.json` ke Git
- ⚠️ **JANGAN** commit `.env` ke Git
- ✅ Gunakan environment variables untuk production
- ✅ Set repository ke Private di GitHub

## 🐛 Troubleshooting

### Bot tidak bisa scan QR
- Pastikan Chromium terinstall dengan benar
- Cek logs untuk error message

### Data tidak ditemukan
- Pastikan nomor HP ada di spreadsheet (kolom G)
- Cek format nomor HP di spreadsheet
- Lihat logs untuk nomor yang dicari

### Bot disconnect
- Session WhatsApp expired
- Scan QR code lagi
- Backup folder `.wwebjs_auth` untuk restore session

### Error Google Sheets API
- Pastikan Service Account punya akses ke spreadsheet
- Cek `SPREADSHEET_ID` sudah benar
- Pastikan Google Sheets API enabled di Google Cloud

## 📊 Monitoring

### Health Check
```bash
curl http://localhost:3000/health
```

Response:
```json
{
  "status": "ok",
  "uptime": 12345
}
```

### Logs
```bash
# Railway
railway logs

# Docker
docker logs container_name

# PM2
pm2 logs wa-bot
```

## 🔄 Update Bot

```bash
# Pull latest changes
git pull

# Install new dependencies (if any)
npm install

# Restart bot
npm start
```

Untuk Railway, push ke GitHub akan otomatis trigger redeploy:
```bash
git add .
git commit -m "Update feature"
git push
```

## 💰 Biaya

### Railway.app (Recommended)
- Free: $5 credit/bulan
- Estimasi usage: ~$1.70/bulan
- **Gratis untuk bot kecil-menengah!**

### VPS
- $5-10/bulan
- Full control
- Persistent storage

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## 🆘 Support

Jika ada pertanyaan atau masalah:
1. Cek [RAILWAY_DEPLOY.md](RAILWAY_DEPLOY.md) untuk troubleshooting
2. Lihat logs untuk error message
3. Buka issue di GitHub

## 🎉 Credits

Built with:
- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [Node.js](https://nodejs.org/)

---

**Made with ❤️ for easy data lookup via WhatsApp**
