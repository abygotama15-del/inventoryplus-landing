export const FEATURE_TABS = {
  inventaris: {
    eyebrow: 'Modul Inventaris',
    title: 'Saldo stok per lokasi yang selalu akurat dan siap audit',
    description:
      'Catat saldo awal, pindai barcode saat operasional harian, lakukan transfer antar gudang, hingga jadwalkan stock opname dengan selisih yang langsung terekam di riwayat mutasi.',
    bullets: [
      'Scan barcode instan untuk cek saldo & percepat pencatatan barang keluar-masuk',
      'Transfer stok antar lokasi lengkap dengan dokumen pengiriman & status penerimaan',
      'Stock opname terjadwal (SO) dengan perbandingan jumlah fisik vs sistem otomatis'
    ],
    tags: ['Saldo Stok', 'Scan Barcode', 'Transfer Stok', 'Stock Opname', 'Riwayat Mutasi']
  },
  pembelian: {
    eyebrow: 'Modul Pembelian (P2P)',
    title: 'Dari permintaan barang hingga invoice lunas dalam satu alur',
    description:
      'Hubungkan Permintaan Pembelian (PR), Pesanan Pembelian (PO), Penerimaan Barang (GR), dan Pembayaran Invoice tanpa salin-tempel manual—plus jalur Pembelian Langsung saat butuh cepat.',
    bullets: [
      'Konversi PR disetujui langsung menjadi PO ke pemasok terdaftar (PM-xxx)',
      'Penerimaan barang (GR) otomatis memperbarui stok & menandai PO siap dibayar',
      'Pembelian langsung mendukung unggah nota dan langsung menambah saldo lokasi'
    ],
    tags: ['Permintaan PR', 'Pesanan PO', 'Penerimaan GR', 'Pembelian Langsung', 'Invoice']
  },
  aset: {
    eyebrow: 'Manajemen Aset',
    title: 'Pantau siklus hidup aset sekaligus penyusutan garis lurus bulanan',
    description:
      'Kelola setiap unit aset dengan tag unik, PIC penanggung jawab, klasifikasi Level 1–3, riwayat perpindahan, maintenance, hingga disposal—dan posting depresiasi bulanan tanpa rumus Excel rumit.',
    bullets: [
      'Klasifikasi pengawasan Level 1 (Light), Level 2 (Medium), dan Level 3 (Heavy Asset)',
      'Hitung preview penyusutan garis lurus bulanan sebelum diposting ke periode aktif',
      'Riwayat lengkap mutasi PIC, jadwal perawatan, dan pencatatan penghapusan aset'
    ],
    tags: ['Register Aset', 'Level Aset 1–3', 'PIC & Maintenance', 'Depresiasi Garis Lurus']
  },
  laporan: {
    eyebrow: 'Analisis & Pelaporan',
    title: 'Pratinjau dan unduh rekap stok serta nilai HPP per lokasi',
    description:
      'Hemat jam kerja tutup buku setiap akhir bulan. Seluruh pergerakan transaksi, status PO terbuka, opname, hingga valuasi stok dan HPP sudah terstruktur rapi dan siap ekspor.',
    bullets: [
      'Rekap Stok & HPP memuat sheet ringkasan organisasi plus sheet rinci tiap lokasi',
      'Laporan PO dan PO belum terpenuhi tersedia tanpa nilai biaya untuk keamanan data',
      'Filter riwayat mutasi berdasarkan rentang tanggal, gudang, tipe, dan referensi'
    ],
    tags: ['Rekap Stok & HPP', 'Mutasi Stok', 'PO Terbuka', 'Ekspor Multi-Sheet']
  },
  akses: {
    eyebrow: 'Tata Kelola & RBAC',
    title: 'Pisahkan tanggung jawab tim dengan kontrol role yang presisi',
    description:
      'Kelola Master Data terpusat (Barang, Kategori, Satuan, Lokasi, Pemasok) dalam workspace multi-tenant yang aman, lengkap dengan role bawaan dan izin kustom per anggota tim.',
    bullets: [
      'Isolasi workspace organisasi aktif sehingga data tiap unit usaha tetap terjaga',
      'Atur izin spesifik per role: buat draft, setujui PR, posting opname, hingga akses HPP',
      'Pencarian dan pengarsipan Master Data yang rapi lengkap dengan tombol ekspor'
    ],
    tags: ['Multi-Tenant', 'Role & Izin', 'Master Data', 'Arsip & Ekspor']
  }
};

export const ROLES_DATA = [
  {
    name: 'Tenant Administrator',
    type: 'Sistem',
    perms: [
      { label: 'Kelola Master Data & Role', allowed: true },
      { label: 'Approve PR & Penerbitan PO', allowed: true },
      { label: 'Posting Stock Opname & Depresiasi', allowed: true },
      { label: 'Lihat & Unduh Rekap Stok + HPP', allowed: true }
    ]
  },
  {
    name: 'Kepala Gudang',
    type: 'Kustom',
    perms: [
      { label: 'Kelola Master Data & Role', allowed: false },
      { label: 'Buat PR & Konfirmasi Penerimaan GR', allowed: true },
      { label: 'Transfer Stok & Posting Opname', allowed: true },
      { label: 'Lihat & Unduh Rekap Stok + HPP', allowed: false }
    ]
  },
  {
    name: 'Finance & Audit',
    type: 'Kustom',
    perms: [
      { label: 'Kelola Master Data & Role', allowed: false },
      { label: 'Verifikasi Pembayaran & Invoice PO', allowed: true },
      { label: 'Posting Depresiasi Aset Bulanan', allowed: true },
      { label: 'Lihat & Unduh Rekap Stok + HPP', allowed: true }
    ]
  }
];

export const ASSETS_DATA = [
  { monthly: 2450000, baseAcc: 14700000 },
  { monthly: 650000, baseAcc: 3900000 },
  { monthly: 185000, baseAcc: 1110000 }
];
