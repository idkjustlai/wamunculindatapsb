const { google } = require('googleapis');
const path = require('path');
require('dotenv').config();

// Konfigurasi Google Sheets
const SPREADSHEET_ID = process.env.SPREADSHEET_ID;

// Inisialisasi Google Sheets API
async function getGoogleSheetsClient() {
    // Support untuk Railway/Cloud deployment dengan environment variable
    // atau local development dengan file credentials.json
    const auth = new google.auth.GoogleAuth({
        credentials: process.env.GOOGLE_CREDENTIALS 
            ? JSON.parse(process.env.GOOGLE_CREDENTIALS)
            : require(path.join(__dirname, 'credentials.json')),
        scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const authClient = await auth.getClient();
    return google.sheets({ version: 'v4', auth: authClient });
}

// Fungsi untuk mendapatkan semua nama sheet
async function getAllSheetNames() {
    try {
        const sheets = await getGoogleSheetsClient();
        
        const response = await sheets.spreadsheets.get({
            spreadsheetId: SPREADSHEET_ID,
        });

        const sheetNames = response.data.sheets.map(sheet => sheet.properties.title);
        console.log('Sheet yang ditemukan:', sheetNames);
        return sheetNames;
    } catch (error) {
        console.error('Error mendapatkan daftar sheet:', error);
        throw error;
    }
}

// Fungsi untuk mencari data berdasarkan nomor HP di semua sheet
async function getDataByPhone(phoneNumber) {
    try {
        const sheets = await getGoogleSheetsClient();
        
        // Dapatkan semua nama sheet
        const sheetNames = await getAllSheetNames();
        
        // Normalisasi nomor HP untuk pencarian
        const normalizedPhone = normalizePhoneNumber(phoneNumber);
        console.log(`Mencari nomor HP: ${normalizedPhone}`);

        // Cari di setiap sheet
        for (const sheetName of sheetNames) {
            console.log(`Mencari di sheet: ${sheetName}`);
            
            // Ambil data dari sheet (A sampai S untuk mencakup semua kolom)
            const response = await sheets.spreadsheets.values.get({
                spreadsheetId: SPREADSHEET_ID,
                range: `${sheetName}!A:S`,
            });

            const rows = response.data.values;
            
            if (!rows || rows.length === 0) {
                console.log(`Sheet ${sheetName} kosong, lanjut ke sheet berikutnya.`);
                continue;
            }

            // Cari data berdasarkan nomor HP (kolom G = index 6)
            for (let i = 1; i < rows.length; i++) { // Mulai dari index 1 untuk skip header
                const row = rows[i];
                
                // Skip baris kosong
                if (!row || row.length === 0) continue;
                
                const rowPhone = normalizePhoneNumber(row[6] || '');

                if (rowPhone === normalizedPhone) {
                    console.log(`✅ Data ditemukan di sheet: ${sheetName}, baris: ${i + 1}`);
                    
                    return {
                        periode: row[2] || '-',           // Kolom C (PERIODE)
                        tanggal: row[3] || '-',           // Kolom D (TANGGAL PEMASANGAN)
                        nama: row[4] || '-',              // Kolom E (NAMA)
                        namaSecret: row[5] || '-',        // Kolom F (NAMASECRET)
                        nomorHP: row[6] || '-',           // Kolom G (NOMERHP)
                        biaya: row[7] || '-',             // Kolom H (BIAYA)
                        gmaps: row[12] || '-',            // Kolom M (GMAPS) - index 12
                        sn: row[13] || '-',               // Kolom N (SN) - index 13
                        teknisi: row[18] || '-',          // Kolom S (TEKNISI) - index 18
                        sheetName: sheetName              // Info sheet mana data ditemukan
                    };
                }
            }
        }

        console.log(`❌ Data tidak ditemukan untuk nomor: ${normalizedPhone}`);
        return null; // Data tidak ditemukan di semua sheet
    } catch (error) {
        console.error('Error mengambil data dari Google Sheets:', error);
        throw error;
    }
}

// Normalisasi nomor HP untuk pencarian yang lebih fleksibel
function normalizePhoneNumber(phone) {
    if (!phone) return '';
    
    // Hapus semua karakter non-digit
    let normalized = phone.toString().replace(/\D/g, '');
    
    // Jika kosong setelah normalisasi
    if (!normalized) return '';
    
    // Konversi ke format 62xxx
    if (normalized.startsWith('0')) {
        // 08xxx -> 628xxx
        normalized = '62' + normalized.substring(1);
    } else if (normalized.startsWith('62')) {
        // Sudah dalam format 62xxx
        normalized = normalized;
    } else if (normalized.startsWith('8')) {
        // 8xxx -> 628xxx
        normalized = '62' + normalized;
    } else {
        // Format lain, tambahkan 62 di depan
        normalized = '62' + normalized;
    }
    
    return normalized;
}

module.exports = {
    getDataByPhone
};
