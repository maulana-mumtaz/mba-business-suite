import { read, utils } from 'xlsx';

// Helper: Box-Muller Transform
export const randomNormal = (mean, stdDev) => {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  let z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  return mean + (z * stdDev);
};

// Helper: Download CSV
export const downloadCSV = (content, filename) => {
  const blob = new Blob([content], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  window.URL.revokeObjectURL(url);
};

// ==========================================
// UNIVERSAL FILE PARSER (CSV & EXCEL)
// ==========================================

export const parseFile = async (file, type) => {
  const isExcel = file.name.endsWith('.xlsx') || file.name.endsWith('.xls');
  let data = [];

  if (isExcel) {
    // Logic Baca Excel
    const arrayBuffer = await file.arrayBuffer();
    const wb = read(arrayBuffer);
    const sheetName = wb.SheetNames[0];
    const sheet = wb.Sheets[sheetName];
    // Konversi ke JSON mentah: [{col1: val, col2: val}, ...]
    data = utils.sheet_to_json(sheet, { defval: "" }); 
  } else {
    // Logic Baca CSV (Fallback ke logic lama tapi via text)
    const text = await file.text();
    // Konversi CSV Text ke Array of Objects sederhana
    const lines = text.split('\n').filter(l => l.trim());
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace('\r', ''));
    
    for (let i = 1; i < lines.length; i++) {
      const row = lines[i].split(',');
      if (row.length < headers.length) continue;
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = row[idx]?.trim().replace('\r', '');
      });
      data.push(obj);
    }
  }

  // FORMATTING DATA (Sesuaikan dengan kebutuhan Feature)
  
  // 1. Format untuk APRIORI (Return: Array of Transactions)
  if (type === 'transaction') {
    const transactions = {};
    
    data.forEach(row => {
      // Cari key yang mirip 'transaction' atau 'id'
      const txKey = Object.keys(row).find(k => k.includes('transaction') || k.includes('id') || k.includes('invoice'));
      // Cari key yang mirip 'item' atau 'product'
      const itemKey = Object.keys(row).find(k => k.includes('item') || k.includes('product') || k.includes('name'));

      if (txKey && itemKey && row[txKey] && row[itemKey]) {
        const id = row[txKey];
        const item = row[itemKey];
        if (!transactions[id]) transactions[id] = [];
        transactions[id].push(item);
      }
    });

    if (Object.keys(transactions).length === 0) {
      throw new Error("Format salah! Pastikan ada kolom 'transaction_id' dan 'item'.");
    }
    return Object.values(transactions);
  }

  // 2. Format untuk PRICING (Return: Array of Items)
  if (type === 'pricing') {
    const items = [];
    data.forEach((row, idx) => {
      // Cari key fleksibel
      const nameKey = Object.keys(row).find(k => k.includes('name') || k.includes('item'));
      const priceKey = Object.keys(row).find(k => k.includes('price') || k.includes('harga'));
      const costKey = Object.keys(row).find(k => k.includes('cost') || k.includes('modal') || k.includes('hpp'));

      if (nameKey && priceKey && costKey) {
        items.push({
          id: Date.now() + idx,
          name: row[nameKey],
          price: parseFloat(row[priceKey]) || 0,
          cost: parseFloat(row[costKey]) || 0
        });
      }
    });

    if (items.length === 0) {
      throw new Error("Format salah! Pastikan ada kolom 'name', 'price', dan 'cost'.");
    }
    return items;
  }

  return [];
};