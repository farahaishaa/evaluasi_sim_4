/**
 * Roti Pagi - penerima data formulir ke Google Sheets.
 * Tempel di Extensions > Apps Script pada Google Sheets Anda, lalu Deploy sebagai Web App.
 */
const SHEETS = {
  kue_custom: {
    name: 'Kue Custom',
    headers: ['Timestamp', 'Nama Lengkap', 'Jenis Kue', 'Tanggal Pengambilan', 'Jumlah Pesanan', 'Nomor WhatsApp'],
    row: (p) => [new Date(), p.nama, p.jenis_kue, p.tanggal_pengambilan, p.jumlah, "'" + p.whatsapp]
  },
  pemesanan_online: {
    name: 'Pemesanan Online',
    headers: ['Timestamp', 'Nama Lengkap', 'Pilihan Produk', 'Jumlah', 'Metode Pengambilan', 'Nomor WhatsApp'],
    row: (p) => [new Date(), p.nama, p.produk, p.jumlah, p.metode, "'" + p.whatsapp]
  }
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = e.parameter;
    const cfg = SHEETS[p.form_type];
    if (!cfg) throw new Error('form_type tidak dikenal: ' + p.form_type);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(cfg.name);
    if (!sheet) {
      sheet = ss.insertSheet(cfg.name);
      sheet.appendRow(cfg.headers);
      sheet.getRange(1, 1, 1, cfg.headers.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }
    sheet.appendRow(cfg.row(p));
    return ContentService.createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ result: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Opsional: buka URL Web App di browser untuk memastikan skrip aktif.
function doGet() {
  return ContentService.createTextOutput('Roti Pagi Apps Script aktif.');
}
