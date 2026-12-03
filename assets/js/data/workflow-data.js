export const WORKFLOW_STEPS = [
  {
    number: '01',
    code: 'PR',
    title: 'Permintaan Pembelian',
    docExample: 'PR-81783170AE73',
    summary:
      'Tim gudang atau cabang membuat draft kebutuhan barang beserta lokasi tujuan dan tanggal dibutuhkan, lalu mengajukan persetujuan secara terstruktur.',
    autoTrigger: 'Notifikasi persetujuan otomatis dikirim ke penanggung jawab anggaran.',
    outcomes: [
      'Draft permintaan dapat dilanjutkan kapan saja sebelum diajukan',
      'Terhubung langsung dengan lokasi penyimpanan dan katalog barang',
      'Mencegah pembelian duplikat karena riwayat PR terekam jelas'
    ]
  },
  {
    number: '02',
    code: 'PO',
    title: 'Pesanan Pembelian',
    docExample: 'PO-17464C05DF26',
    summary:
      'Permintaan yang disetujui dikonversi langsung menjadi Pesanan Pembelian resmi ke pemasok terdaftar tanpa mengetik ulang daftar barang.',
    autoTrigger: 'Status pemenuhan PO dipantau otomatis sampai seluruh kuantitas diterima.',
    outcomes: [
      'Nomor PO tertaut permanen ke nomor PR dan direktori Pemasok (PM-001)',
      'Pantau sisa kuantitas pada laporan PO belum terpenuhi secara real-time',
      'Mendukung pembelian langsung dengan lampiran nota untuk kebutuhan mendesak'
    ]
  },
  {
    number: '03',
    code: 'GR',
    title: 'Penerimaan Barang',
    docExample: 'GR-EBA80A1F0765',
    summary:
      'Saat barang tiba, staf gudang mencatat penerimaan berdasarkan PO dipesan dan lokasi penerimaan. Stok bertambah seketika setelah dikonfirmasi.',
    autoTrigger: 'Saldo stok lokasi bertambah otomatis & PO penuh berpindah ke daftar siap dibayar.',
    outcomes: [
      'Dukungan penerimaan parsial maupun penuh dengan catatan selisih',
      'Posting langsung memperbarui saldo stok dan riwayat mutasi barang',
      'Memastikan hanya barang yang benar-benar diterima yang masuk ke tagihan'
    ]
  },
  {
    number: '04',
    code: 'SO',
    title: 'Mutasi, Transfer & Opname',
    docExample: 'SO-FA3673DDB4E0',
    summary:
      'Kelola perpindahan stok antar lokasi, pengeluaran operasional, scan barcode, serta stock opname berkala dengan jejak audit lengkap.',
    autoTrigger: 'Selisih hasil opname diposting sebagai penyesuaian yang tercatat permanen.',
    outcomes: [
      'Transfer stok antar gudang/ruangan lengkap dengan status penerimaan',
      'Riwayat stok bisa disaring per barang, referensi, rentang tanggal, dan gudang',
      'Peringatan stok rendah otomatis saat kuantitas menyentuh batas pemesanan'
    ]
  },
  {
    number: '05',
    code: 'HPP',
    title: 'Invoice, Aset & Rekap HPP',
    docExample: 'INV-2026-1108',
    summary:
      'Pantau pembayaran PO & sisa tagihan, jalankan depresiasi garis lurus bulanan untuk aset terdaftar, dan unduh rekap nilai stok serta HPP per lokasi.',
    autoTrigger: 'Laporan operasional & sheet HPP per lokasi selalu siap diunduh kapan saja.',
    outcomes: [
      'Pemantauan status invoice PO dari belum lunas hingga selesai dibayar',
      'Hitung preview dan posting depresiasi garis lurus aset bulanan',
      'Unduh Rekap Stok & HPP dengan sheet ringkasan dan rincian tiap lokasi'
    ]
  }
];
