const dictionary = {
  en: {
    header: { version: "v2.0 (Pro)" },
    home: {
      hero_title_1: "Advanced Analytics",
      hero_title_2: "Made Simple",
      hero_desc: "Professional tools for Market Basket Analysis and Pricing Strategy. Process data securely in your browser without uploading to any server.",
      btn_start: "Start Analysis",
      apriori_title: "Market Basket Analysis",
      apriori_desc: "Identify product relationships (e.g., \"If user buys Bread, they buy Milk\"). Uses Apriori Algorithm.",
      apriori_cta: "Launch Tool",
      pricing_title: "Pricing Simulator",
      pricing_desc: "Simulate profitability for product bundles using Monte Carlo method. Find the optimal price point.",
      pricing_cta: "Launch Tool"
    },
    common: {
      back: "Back to Tools",
      download_sample: "Download Sample CSV",
      upload_csv: "Upload CSV / Excel File",
      click_change: "Click to change",
      processing: "Processing...",
      run_analysis: "Run Analysis",
      reset: "Reset Analysis", // <--- BARU
      simulate: "Simulate Profit",
      add_manual: "+ Add Manual",
      item_name: "Item Name",
      price: "Selling Price",
      cost: "Cost (HPP)",
      error_file_size: "File size too large (Max 10MB).",
      error_csv_invalid: "CSV Invalid",
      error_no_items: "No valid items found in CSV / Excel"
    },
    apriori: {
      title: "Market Basket Analysis",
      guide_title: "Quick Guide & File Format",
      guide_goal: "Goal: Find patterns like \"If user buys X, they likely buy Y\".",
      guide_req: "Required CSV / Excel Format:",
      input_title: "Input Data",
      params_support: "Min Support",
      params_confidence: "Min Confidence",
      res_tx: "Total Txns",
      res_items: "Frequent Items",
      res_rules: "Strong Rules",
      table_title: "Generated Rules",
      th_if: "If Buy (Antecedent)",
      th_then: "Then Buy (Consequent)",
      th_supp: "Support",
      th_conf: "Confidence",
      th_lift: "Lift",
      empty_state: "Upload a CSV / Excel file to see association rules.",
      no_rules: "No rules found. Try lowering Min Support or Min Confidence."
    },
    pricing: {
      title: "Bundle Pricing Simulator",
      guide_title: "Quick Guide & File Format",
      guide_goal: "Goal: Find the best price for a bundle of items.",
      guide_req: "Required CSV / Excel Format:",
      input_title: "Bundle Items",
      res_rec_price: "Recommended Price",
      res_base_price: "Sum of Singles",
      res_max_profit: "Max Profit / Cust",
      chart_title: "Price vs Profit Curve",
      chart_help: "How to read: The chart shows predicted profit per customer at different bundle price points. The peak (Green Line) suggests the best price.",
      empty_state: "Add items or upload CSV / Excel to simulate."
    }
  },
  id: {
    header: { version: "v2.0 (Pro)" },
    home: {
      hero_title_1: "Analisis Bisnis",
      hero_title_2: "Jadi Lebih Mudah",
      hero_desc: "Alat profesional untuk Analisis Keranjang Belanja dan Strategi Harga. Proses data secara aman di browser Anda tanpa upload ke server.",
      btn_start: "Mulai Analisis",
      apriori_title: "Market Basket Analysis",
      apriori_desc: "Identifikasi hubungan antar produk (cth: \"Jika beli Roti, biasanya beli Susu\"). Menggunakan Algoritma Apriori.",
      apriori_cta: "Buka Alat",
      pricing_title: "Simulator Harga",
      pricing_desc: "Simulasi keuntungan paket bundling menggunakan metode Monte Carlo. Temukan titik harga optimal.",
      pricing_cta: "Buka Alat"
    },
    common: {
      back: "Kembali ke Menu",
      download_sample: "Download Contoh CSV",
      upload_csv: "Unggah File CSV / Excel",
      click_change: "Klik untuk ganti",
      processing: "Memproses...",
      run_analysis: "Jalankan Analisis",
      reset: "Reset / Ulangi", // <--- BARU
      simulate: "Simulasi Profit",
      add_manual: "+ Tambah Manual",
      item_name: "Nama Item",
      price: "Harga Jual",
      cost: "Modal (HPP)",
      error_file_size: "Ukuran file terlalu besar (Max 10MB).",
      error_csv_invalid: "CSV / Excel Tidak Valid",
      error_no_items: "Tidak ada item valid di CSV / Excel"
    },
    apriori: {
      title: "Market Basket Analysis",
      guide_title: "Panduan Cepat & Format File",
      guide_goal: "Tujuan: Temukan pola seperti \"Jika user beli X, kemungkinan beli Y\".",
      guide_req: "Format CSV / Excel Wajib:",
      input_title: "Input Data",
      params_support: "Min Support (Frekuensi)",
      params_confidence: "Min Confidence (Akurasi)",
      res_tx: "Total Transaksi",
      res_items: "Item Sering Muncul",
      res_rules: "Aturan Kuat",
      table_title: "Hasil Aturan Asosiasi",
      th_if: "Jika Beli (Sebab)",
      th_then: "Maka Beli (Akibat)",
      th_supp: "Support",
      th_conf: "Confidence",
      th_lift: "Lift (Kekuatan)",
      empty_state: "Unggah file CSV / Excel untuk melihat aturan asosiasi.",
      no_rules: "Tidak ada aturan ditemukan. Coba turunkan Min Support atau Confidence."
    },
    pricing: {
      title: "Simulator Harga Bundling",
      guide_title: "Panduan Cepat & Format File",
      guide_goal: "Tujuan: Menentukan harga jual terbaik untuk paket produk.",
      guide_req: "Format CSV / Excel Wajib:",
      input_title: "Item dalam Paket",
      res_rec_price: "Rekomendasi Harga",
      res_base_price: "Total Harga Satuan",
      res_max_profit: "Max Profit / Pelanggan",
      chart_title: "Kurva Harga vs Keuntungan",
      chart_help: "Cara baca: Grafik menunjukkan prediksi keuntungan per pelanggan pada berbagai titik harga. Puncak (Garis Hijau) adalah harga yang paling menguntungkan.",
      empty_state: "Tambah item atau unggah CSV / Excel untuk simulasi."
    }
  }
};

export default dictionary;