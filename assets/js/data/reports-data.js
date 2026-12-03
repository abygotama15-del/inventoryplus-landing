export const REPORTS_MAP = {
  'rekap-hpp': {
    title: 'Rekap stok & HPP',
    description: 'Rekap nilai stok terkini dengan sheet ringkasan dan sheet per lokasi.',
    format: 'XLSX Multi-Sheet',
    highlightMetric: 'Rp 486.450.000',
    highlightLabel: 'Total nilai persediaan lintas 4 lokasi',
    columns: ['Lokasi', 'SKU Aktif', 'Total Qty', 'Nilai Persediaan (HPP)'],
    rows: [
      ['Gudang Pusat', '96 SKU', '4.280', 'Rp 312.900.000'],
      ['Office', '52 SKU', '640', 'Rp 68.150.000'],
      ['Gudang Barat', '64 SKU', '1.920', 'Rp 105.400.000']
    ]
  },
  'saldo-stok': {
    title: 'Saldo stok',
    description: 'Jumlah tersedia per barang dan lokasi penyimpanan aktif.',
    format: 'XLSX / CSV',
    highlightMetric: '312 Saldo',
    highlightLabel: 'Posisi stok real-time per lokasi',
    columns: ['Kode', 'Nama Barang', 'Lokasi', 'Saldo Stok'],
    rows: [
      ['MB-01', 'Kemasan Box Kraft M', 'Gudang Pusat', '50 pack'],
      ['EL-14', 'Scanner Barcode Wireless', 'Office', '18 unit'],
      ['BH-08', 'Label Thermal 100x150', 'Gudang Barat', '240 roll']
    ]
  },
  'mutasi-stok': {
    title: 'Mutasi stok',
    description: 'Riwayat perubahan saldo, sumber transaksi, dan saldo setelah posting.',
    format: 'XLSX / CSV',
    highlightMetric: '+50 Net',
    highlightLabel: 'Terekam otomatis dari setiap dokumen',
    columns: ['Referensi', 'Tipe Pergerakan', 'Perubahan', 'Saldo Akhir'],
    rows: [
      ['GR-EBA80A1F', 'Penerimaan PO', '+59', '59'],
      ['SO-FA3673DD', 'Penyesuaian Opname', '-9', '50'],
      ['TR-9012BA4C', 'Transfer Masuk', '+25', '75']
    ]
  },
  'pesanan-pembelian': {
    title: 'Pesanan pembelian',
    description: 'Status pesanan dan estimasi kedatangan tanpa nilai biaya untuk tim gudang.',
    format: 'XLSX / PDF',
    highlightMetric: '14 PO Aktif',
    highlightLabel: 'Visibilitas kedatangan aman tanpa ekspos harga',
    columns: ['Nomor PO', 'Pemasok', 'Estimasi Tiba', 'Status'],
    rows: [
      ['PO-17464C05', 'WJBAR (PM-001)', '02 Des 2026', 'Sebagian Diterima'],
      ['PO-17469B12', 'PT Kemas Prima', '05 Des 2026', 'Dipesan'],
      ['PO-17470D88', 'CV Mandiri Jaya', '08 Des 2026', 'Disetujui']
    ]
  },
  'po-belum-terpenuhi': {
    title: 'PO belum terpenuhi',
    description: 'Sisa kuantitas per barang pada PO yang masih terbuka, tanpa data biaya.',
    format: 'XLSX / CSV',
    highlightMetric: '3 Item Pending',
    highlightLabel: 'Pantau backorder pemasok lebih cepat',
    columns: ['Nomor PO', 'Barang', 'Dipesan', 'Sisa Belum Diterima'],
    rows: [
      ['PO-17464C05', 'Kemasan Box Kraft M', '200 pack', '80 pack'],
      ['PO-17469B12', 'Label Thermal 100x150', '150 roll', '150 roll'],
      ['PO-17470D88', 'Lakban Bening 48mm', '100 roll', '40 roll']
    ]
  },
  pemasok: {
    title: 'Pemasok',
    description: 'Direktori pemasok aktif beserta kode, penanggung jawab, dan informasi kontak.',
    format: 'XLSX / CSV',
    highlightMetric: '28 Pemasok',
    highlightLabel: 'Terkelompok rapi dengan kode PM-xxx',
    columns: ['Kode', 'Nama Pemasok', 'Kontak', 'Telepon'],
    rows: [
      ['PM-001', 'WJBAR', 'wjtaufik', '0823-372x-xxxx'],
      ['PM-002', 'PT Kemas Prima', 'Rina Hartono', '021-5439-xxxx'],
      ['PM-003', 'CV Mandiri Jaya', 'Budi Santoso', '0812-889x-xxxx']
    ]
  },
  'stock-opname': {
    title: 'Stock opname',
    description: 'Status dokumen opname per lokasi, selisih fisik, dan riwayat posting.',
    format: 'XLSX / PDF',
    highlightMetric: '99,2% Akurasi',
    highlightLabel: 'Riwayat hitung fisik terdokumentasi rapi',
    columns: ['Nomor Dokumen', 'Lokasi', 'Tanggal', 'Status'],
    rows: [
      ['SO-FA3673DD', 'Office', '28 Nov 2026', 'Diposting'],
      ['SO-B81240AE', 'Gudang Pusat', '25 Nov 2026', 'Diposting'],
      ['SO-C19822FF', 'Gudang Barat', '01 Des 2026', 'Dalam Proses']
    ]
  }
};
