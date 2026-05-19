const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { getDataByPhone } = require('./sheets');
require('dotenv').config();

// Import keep-alive server untuk deployment
require('./keep-alive');

// Inisialisasi WhatsApp Client
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

// Generate QR Code untuk login
client.on('qr', (qr) => {
    console.log('Scan QR code ini dengan WhatsApp:');
    qrcode.generate(qr, { small: true });
});

// Bot siap
client.on('ready', () => {
    console.log('✅ Bot WhatsApp siap!');
});

// Handle pesan masuk
client.on('message', async (message) => {
    try {
        const messageBody = message.body.trim();
        
        // Ekstrak semua digit dari pesan
        const digits = messageBody.replace(/\D/g, '');
        
        // Validasi: harus ada 12-13 digit (nomor HP Indonesia)
        if (digits.length < 12 || digits.length > 13) {
            return; // Abaikan jika bukan nomor HP yang valid
        }

        // Tampilkan loading
        await message.reply('🔍 Mencari data...');

        // Ambil data dari spreadsheet
        const data = await getDataByPhone(messageBody);

        if (data) {
            const response = formatResponse(data);
            await message.reply(response);
        } else {
            await message.reply(`❌ Data dengan nomor HP *${messageBody}* tidak ditemukan.`);
        }
    } catch (error) {
        console.error('Error handling message:', error);
        await message.reply('❌ Terjadi kesalahan saat memproses permintaan.');
    }
});

// Format response yang rapi
function formatResponse(data) {
    let response = `✅ *DATA DITEMUKAN*\n\n`;
    response += `📅 *Periode:* ${data.periode}\n`;
    response += `📆 *Tanggal Pemasangan:* ${data.tanggal}\n`;
    response += `👤 *Nama:* ${data.nama}\n`;
    response += `🔐 *Nama Secret:* ${data.namaSecret}\n`;
    response += `📱 *Nomor HP:* ${data.nomorHP}\n`;
    response += `💰 *Biaya:* ${data.biaya}\n`;
    
    // Tambahkan GMaps dengan link jika tersedia
    if (data.gmaps && data.gmaps !== '-') {
        response += `📍 *GMaps:* ${data.gmaps}\n`;
    }
    
    // Tambahkan SN jika tersedia
    if (data.sn && data.sn !== '-') {
        response += `🔢 *SN:* ${data.sn}\n`;
    }
    
    // Tambahkan Teknisi jika tersedia
    if (data.teknisi && data.teknisi !== '-') {
        response += `🔧 *Teknisi:* ${data.teknisi}\n`;
    }
    
    response += `📋 *Sheet:* ${data.sheetName}`;
    
    return response;
}

// Handle error
client.on('auth_failure', (msg) => {
    console.error('❌ Autentikasi gagal:', msg);
});

client.on('disconnected', (reason) => {
    console.log('❌ Bot terputus:', reason);
});

// Jalankan bot
client.initialize();
