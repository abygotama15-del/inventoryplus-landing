(function () {
  'use strict';

  var WORKSPACE_PRESETS = {
    semua: {
      id: 'semua',
      label: 'Semua Lokasi',
      orgName: 'Solaya',
      itemTypes: 148,
      activeLocations: 4,
      recordedBalances: 312,
      needsAttention: 5,
      safePercent: 94,
      monitoredCount: 148,
      stockIn: 1280,
      stockOut: 435,
      netChange: 845,
      alertTitle: 'Stok rendah: MB-01',
      alertDetail: 'Kemasan Box Kraft M di Gudang Pusat tersisa 50; batas pemesanan 50.',
      recentItems: [
        { code: 'MB-01', name: 'Kemasan Box Kraft M', location: 'Gudang Pusat', qty: 50, unit: 'pack', status: 'rendah' },
        { code: 'EL-14', name: 'Scanner Barcode Wireless', location: 'Office', qty: 18, unit: 'unit', status: 'aman' },
        { code: 'BH-08', name: 'Label Thermal 100x150mm', location: 'Gudang Barat', qty: 240, unit: 'roll', status: 'aman' }
      ]
    },
    'gudang-pusat': {
      id: 'gudang-pusat',
      label: 'Gudang Pusat',
      orgName: 'Solaya',
      itemTypes: 96,
      activeLocations: 1,
      recordedBalances: 96,
      needsAttention: 3,
      safePercent: 97,
      monitoredCount: 96,
      stockIn: 840,
      stockOut: 290,
      netChange: 550,
      alertTitle: 'Stok rendah: MB-01',
      alertDetail: 'Kemasan Box Kraft M di Gudang Pusat mencapai batas minimum 50 pack.',
      recentItems: [
        { code: 'MB-01', name: 'Kemasan Box Kraft M', location: 'Gudang Pusat', qty: 50, unit: 'pack', status: 'rendah' },
        { code: 'PK-22', name: 'Lakban Bening 48mm', location: 'Gudang Pusat', qty: 185, unit: 'roll', status: 'aman' },
        { code: 'BH-04', name: 'Plastik Polymailer L', location: 'Gudang Pusat', qty: 420, unit: 'pack', status: 'aman' }
      ]
    },
    office: {
      id: 'office',
      label: 'Office',
      orgName: 'Solaya',
      itemTypes: 52,
      activeLocations: 1,
      recordedBalances: 52,
      needsAttention: 2,
      safePercent: 96,
      monitoredCount: 52,
      stockIn: 190,
      stockOut: 64,
      netChange: 126,
      alertTitle: 'Stok rendah: AT-09',
      alertDetail: 'Kertas A4 80gsm di Office tersisa 12 rim; batas pemesanan 15 rim.',
      recentItems: [
        { code: 'AT-09', name: 'Kertas A4 80gsm', location: 'Office', qty: 12, unit: 'rim', status: 'rendah' },
        { code: 'EL-14', name: 'Scanner Barcode Wireless', location: 'Office', qty: 18, unit: 'unit', status: 'aman' },
        { code: 'OF-03', name: 'Tinta Printer Pigment', location: 'Office', qty: 24, unit: 'botol', status: 'aman' }
      ]
    }
  };

  var FEATURE_TABS = {
    inventaris: {
      eyebrow: 'Modul Inventaris',
      title: 'Saldo stok per lokasi yang selalu akurat dan siap audit',
      description: 'Catat saldo awal, pindai barcode saat operasional harian, lakukan transfer antar gudang, hingga jadwalkan stock opname dengan selisih yang langsung terekam di riwayat mutasi.',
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
      description: 'Hubungkan Permintaan Pembelian (PR), Pesanan Pembelian (PO), Penerimaan Barang (GR), dan Pembayaran Invoice tanpa salin-tempel manual—plus jalur Pembelian Langsung saat butuh cepat.',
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
      description: 'Kelola setiap unit aset dengan tag unik, PIC penanggung jawab, klasifikasi Level 1–3, riwayat perpindahan, maintenance, hingga disposal—dan posting depresiasi bulanan tanpa rumus Excel rumit.',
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
      description: 'Hemat jam kerja tutup buku setiap akhir bulan. Seluruh pergerakan transaksi, status PO terbuka, opname, hingga valuasi stok dan HPP sudah terstruktur rapi dan siap ekspor.',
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
      description: 'Kelola Master Data terpusat (Barang, Kategori, Satuan, Lokasi, Pemasok) dalam workspace multi-tenant yang aman, lengkap dengan role bawaan dan izin kustom per anggota tim.',
      bullets: [
        'Isolasi workspace organisasi aktif sehingga data tiap unit usaha tetap terjaga',
        'Atur izin spesifik per role: buat draft, setujui PR, posting opname, hingga akses HPP',
        'Pencarian dan pengarsipan Master Data yang rapi lengkap dengan tombol ekspor'
      ],
      tags: ['Multi-Tenant', 'Role & Izin', 'Master Data', 'Arsip & Ekspor']
    }
  };

  var WORKFLOW_STEPS = [
    {
      number: '01',
      code: 'PR',
      title: 'Permintaan Pembelian',
      docExample: 'PR-81783170AE73',
      summary: 'Tim gudang atau cabang membuat draft kebutuhan barang beserta lokasi tujuan dan tanggal dibutuhkan, lalu mengajukan persetujuan secara terstruktur.',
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
      summary: 'Permintaan yang disetujui dikonversi langsung menjadi Pesanan Pembelian resmi ke pemasok terdaftar tanpa mengetik ulang daftar barang.',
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
      summary: 'Saat barang tiba, staf gudang mencatat penerimaan berdasarkan PO dipesan dan lokasi penerimaan. Stok bertambah seketika setelah dikonfirmasi.',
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
      summary: 'Kelola perpindahan stok antar lokasi, pengeluaran operasional, scan barcode, serta stock opname berkala dengan jejak audit lengkap.',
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
      summary: 'Pantau pembayaran PO & sisa tagihan, jalankan depresiasi garis lurus bulanan untuk aset terdaftar, dan unduh rekap nilai stok serta HPP per lokasi.',
      autoTrigger: 'Laporan operasional & sheet HPP per lokasi selalu siap diunduh kapan saja.',
      outcomes: [
        'Pemantauan status invoice PO dari belum lunas hingga selesai dibayar',
        'Hitung preview dan posting depresiasi garis lurus aset bulanan',
        'Unduh Rekap Stok & HPP dengan sheet ringkasan dan rincian tiap lokasi'
      ]
    }
  ];

  var REPORTS_MAP = {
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

  var ROLES_DATA = [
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

  var ASSETS_DATA = [
    { monthly: 2450000, baseAcc: 14700000 },
    { monthly: 650000, baseAcc: 3900000 },
    { monthly: 185000, baseAcc: 1110000 }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatIdr(num) {
    return 'Rp ' + new Intl.NumberFormat('id-ID').format(num);
  }

  function retriggerAnimation(el) {
    if (!el) return;
    el.classList.remove('animate-panel-in');
    void el.offsetWidth;
    el.classList.add('animate-panel-in');
  }

  /* 1. Sticky Navbar & Mobile Menu */
  var header = document.getElementById('site-header');
  var mobileToggle = document.getElementById('mobile-menu-toggle');
  var mobileMenu = document.getElementById('mobile-nav-menu');
  var iconMenuOpen = document.getElementById('icon-menu-open');
  var iconMenuClose = document.getElementById('icon-menu-close');
  var mobileOpen = false;

  function updateHeaderScroll() {
    if (!header) return;
    var scrolled = window.scrollY > 18;
    header.classList.toggle('border-b', scrolled);
    header.classList.toggle('border-[#E2EAE5]/90', scrolled);
    header.classList.toggle('bg-white/92', scrolled);
    header.classList.toggle('shadow-[0_6px_28px_-18px_rgba(9,53,34,0.18)]', scrolled);
    header.classList.toggle('backdrop-blur-md', scrolled);
    header.classList.toggle('bg-transparent', !scrolled);
  }

  function setMobileMenu(open) {
    mobileOpen = open;
    if (!mobileMenu || !mobileToggle) return;
    mobileMenu.classList.toggle('hidden', !open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileToggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    if (iconMenuOpen) iconMenuOpen.classList.toggle('hidden', open);
    if (iconMenuClose) iconMenuClose.classList.toggle('hidden', !open);
  }

  updateHeaderScroll();
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });

  if (mobileToggle) {
    mobileToggle.addEventListener('click', function () {
      setMobileMenu(!mobileOpen);
    });
  }

  document.querySelectorAll('[data-mobile-nav-link]').forEach(function (link) {
    link.addEventListener('click', function () {
      setMobileMenu(false);
    });
  });

  /* 2. Hero Workspace Location Presets & Notification Popover */
  var circumference = 2 * Math.PI * 40;
  var heroNotifBtn = document.getElementById('hero-notif-btn');
  var heroNotifPopover = document.getElementById('hero-notif-popover');
  var heroNotifClose = document.getElementById('hero-notif-close');

  function setHeroNotif(open) {
    if (!heroNotifPopover || !heroNotifBtn) return;
    heroNotifPopover.classList.toggle('hidden', !open);
    heroNotifBtn.setAttribute('aria-expanded', String(open));
  }

  if (heroNotifBtn) {
    heroNotifBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var isHidden = heroNotifPopover.classList.contains('hidden');
      setHeroNotif(isHidden);
    });
  }

  if (heroNotifClose) {
    heroNotifClose.addEventListener('click', function () {
      setHeroNotif(false);
    });
  }

  document.addEventListener('click', function (e) {
    if (
      heroNotifPopover &&
      !heroNotifPopover.classList.contains('hidden') &&
      !heroNotifPopover.contains(e.target) &&
      e.target !== heroNotifBtn
    ) {
      setHeroNotif(false);
    }
  });

  document.querySelectorAll('[data-hero-preset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-hero-preset');
      var preset = WORKSPACE_PRESETS[id];
      if (!preset) return;

      document.querySelectorAll('[data-hero-preset]').forEach(function (b) {
        var active = b.getAttribute('data-hero-preset') === id;
        b.setAttribute('aria-selected', String(active));
        b.setAttribute('tabindex', active ? '0' : '-1');
        b.className =
          'min-h-8 cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-all ' +
          (active
            ? 'bg-[#006B38] text-white shadow-xs'
            : 'text-[#3B5347] hover:text-[#006B38]');
      });

      var panel = document.getElementById('hero-workspace-panel');
      if (panel) panel.setAttribute('aria-labelledby', 'hero-workspace-tab-' + id);

      var setText = function (elId, text) {
        var el = document.getElementById(elId);
        if (el) el.textContent = text;
      };

      setText('hero-org-sidebar', preset.orgName);
      setText('hero-greeting-name', 'Halo, ' + preset.orgName + '!');
      setText('hero-banner-balances', preset.recordedBalances + ' saldo tercatat');
      setText('hero-banner-locations', preset.activeLocations + ' lokasi aktif');
      setText('hero-kpi-items', String(preset.itemTypes));
      setText('hero-kpi-locations', String(preset.activeLocations));
      setText('hero-kpi-balances', String(preset.recordedBalances));
      setText('hero-kpi-attention', String(preset.needsAttention));
      setText('hero-donut-attention', String(preset.needsAttention));
      setText('hero-donut-monitored', String(preset.monitoredCount));
      setText('hero-donut-percent', preset.safePercent + '%');
      setText('hero-flow-in', '+' + preset.stockIn + ' masuk');
      setText('hero-flow-out', '-' + preset.stockOut + ' keluar');
      setText('hero-flow-net', 'Net +' + preset.netChange);
      setText('hero-alert-title', preset.alertTitle);
      setText('hero-alert-detail', preset.alertDetail);

      var ring = document.getElementById('hero-donut-ring');
      if (ring) {
        var offset = circumference - (preset.safePercent / 100) * circumference;
        ring.setAttribute('stroke-dashoffset', String(offset));
      }

      var listEl = document.getElementById('hero-recent-items');
      if (listEl) {
        listEl.innerHTML = preset.recentItems
          .map(function (item) {
            var isLow = item.status === 'rendah';
            var badgeClass = isLow
              ? 'bg-[#FEF3D9] text-[#804B00]'
              : 'bg-[#E6F6EC] text-[#006B38]';
            var badgeText = isLow ? 'Batas min.' : 'Aman';
            return (
              '<div class="flex items-center justify-between gap-2 py-2 text-xs first:pt-0 last:pb-0">' +
              '<div class="min-w-0">' +
              '<p class="truncate font-semibold text-[#13291F]">' + escapeHtml(item.name) + '</p>' +
              '<p class="font-mono text-[10px] text-[#455F52]">' + escapeHtml(item.code + ' · ' + item.location) + '</p>' +
              '</div>' +
              '<div class="flex shrink-0 items-center gap-2">' +
              '<span class="rounded-full px-2 py-0.5 text-[10px] font-semibold ' + badgeClass + '">' + badgeText + '</span>' +
              '<span class="font-mono text-xs font-bold text-[#0D1F17]">' + escapeHtml(item.qty + ' ' + item.unit) + '</span>' +
              '</div>' +
              '</div>'
            );
          })
          .join('');
      }
    });
  });

  /* 3. Feature Showcase 5 Module Tabs */
  var checkSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3 w-3" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>';

  document.querySelectorAll('[data-feature-tab]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-feature-tab');
      var meta = FEATURE_TABS[key];
      if (!meta) return;

      document.querySelectorAll('[data-feature-tab]').forEach(function (b) {
        var active = b.getAttribute('data-feature-tab') === key;
        b.setAttribute('aria-selected', String(active));
        b.setAttribute('tabindex', active ? '0' : '-1');
        b.className =
          'inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all ' +
          (active
            ? 'border-[#006B38] bg-[#006B38] text-white shadow-[0_10px_24px_-12px_rgba(0,107,56,0.7)]'
            : 'border-[#D3E1D9] bg-white text-[#2F483C] hover:border-[#9EC4AE] hover:text-[#006B38]');
      });

      var panel = document.getElementById('feature-panel');
      if (panel) panel.setAttribute('aria-labelledby', 'feature-tab-' + key);

      var eyebrowEl = document.getElementById('feature-eyebrow');
      var titleEl = document.getElementById('feature-title');
      var descEl = document.getElementById('feature-description');
      var bulletsEl = document.getElementById('feature-bullets');
      var tagsEl = document.getElementById('feature-tags');

      if (eyebrowEl) eyebrowEl.textContent = meta.eyebrow;
      if (titleEl) titleEl.textContent = meta.title;
      if (descEl) descEl.textContent = meta.description;

      if (bulletsEl) {
        bulletsEl.innerHTML = meta.bullets
          .map(function (b) {
            return (
              '<li class="flex items-start gap-2.5 text-sm text-[#1E362B]">' +
              '<span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#006B38] text-white">' +
              checkSvg +
              '</span>' +
              '<span>' + escapeHtml(b) + '</span>' +
              '</li>'
            );
          })
          .join('');
      }

      if (tagsEl) {
        tagsEl.innerHTML = meta.tags
          .map(function (t) {
            return (
              '<span class="rounded-lg border border-[#D2E2D8] bg-white px-2.5 py-1 text-xs font-medium text-[#354F42]">' +
              escapeHtml(t) +
              '</span>'
            );
          })
          .join('');
      }

      document.querySelectorAll('[data-sim-panel]').forEach(function (sim) {
        sim.classList.toggle('hidden', sim.getAttribute('data-sim-panel') !== key);
      });

      retriggerAnimation(document.getElementById('feature-panel-grid'));
    });
  });

  /* 3a. Inventaris Simulation Controls */
  var invScanned = false;
  var invScanBtn = document.getElementById('inv-scan-btn');
  var invScanLabel = document.getElementById('inv-scan-label');
  var invRowMb01 = document.getElementById('inv-row-mb01');

  if (invScanBtn) {
    invScanBtn.addEventListener('click', function () {
      invScanned = !invScanned;
      invScanBtn.setAttribute('aria-pressed', String(invScanned));
      invScanBtn.className =
        'inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ' +
        (invScanned
          ? 'border-[#006B38] bg-[#E8F6EC] text-[#006B38]'
          : 'border-[#CFE0D6] bg-white text-[#1E372B] hover:border-[#006B38]');
      if (invScanLabel) invScanLabel.textContent = invScanned ? 'MB-01 Terpindai' : 'Scan barcode';
      if (invRowMb01) {
        invRowMb01.classList.toggle('bg-[#E9F7EE]', invScanned);
        invRowMb01.classList.toggle('bg-white', !invScanned);
      }
    });
  }

  document.querySelectorAll('[data-inv-view]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var view = btn.getAttribute('data-inv-view');
      document.querySelectorAll('[data-inv-view]').forEach(function (b) {
        var active = b.getAttribute('data-inv-view') === view;
        b.setAttribute('aria-pressed', String(active));
        b.className =
          'min-h-8 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ' +
          (active ? 'bg-[#006B38] text-white' : 'text-[#3B5347]');
      });
      var invTitle = document.getElementById('inv-title');
      var saldoView = document.getElementById('inv-view-saldo');
      var opnameView = document.getElementById('inv-view-opname');
      if (invTitle) invTitle.textContent = view === 'saldo' ? 'Saldo stok' : 'Stock opname';
      if (saldoView) saldoView.classList.toggle('hidden', view !== 'saldo');
      if (opnameView) opnameView.classList.toggle('hidden', view !== 'opname');
    });
  });

  /* 3b. Pembelian Simulation Controls */
  document.querySelectorAll('[data-pembelian-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.getAttribute('data-pembelian-mode');
      document.querySelectorAll('[data-pembelian-mode]').forEach(function (b) {
        var active = b.getAttribute('data-pembelian-mode') === mode;
        b.setAttribute('aria-pressed', String(active));
        b.className =
          'min-h-8 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ' +
          (active ? 'bg-[#006B38] text-white' : 'text-[#3B5347]');
      });
      var titleEl = document.getElementById('pembelian-title');
      var poView = document.getElementById('pembelian-view-po');
      var directView = document.getElementById('pembelian-view-direct');
      if (titleEl) {
        titleEl.textContent = mode === 'po' ? 'Alur PR → PO → Penerimaan' : 'Pembelian langsung';
      }
      if (poView) poView.classList.toggle('hidden', mode !== 'po');
      if (directView) directView.classList.toggle('hidden', mode !== 'direct');
    });
  });

  /* 3c. Aset Depreciation Simulation Controls */
  var asetPeriodSelect = document.getElementById('aset-period-select');
  var asetCalcBtn = document.getElementById('aset-calc-btn');
  var asetCalculated = true;

  function renderAsetTable() {
    var period = asetPeriodSelect ? asetPeriodSelect.value : 'Nov 2026';
    var multiplier = period === 'Nov 2026' ? 1 : period === 'Des 2026' ? 2 : 3;

    var colPeriod = document.getElementById('aset-col-period');
    var footerPeriod = document.getElementById('aset-footer-period');
    var footerTotal = document.getElementById('aset-footer-total');

    if (colPeriod) colPeriod.textContent = 'Akumulasi (' + period + ')';
    if (footerPeriod) footerPeriod.textContent = 'Siap posting 3 aset untuk periode ' + period;
    if (footerTotal) {
      footerTotal.textContent = asetCalculated ? formatIdr(3285000) : 'Menunggu preview';
    }

    ASSETS_DATA.forEach(function (asset, idx) {
      var mEl = document.getElementById('aset-monthly-' + idx);
      var aEl = document.getElementById('aset-acc-' + idx);
      if (mEl) mEl.textContent = asetCalculated ? formatIdr(asset.monthly) : '—';
      if (aEl) {
        aEl.textContent = asetCalculated
          ? formatIdr(asset.baseAcc + asset.monthly * multiplier)
          : 'Klik hitung';
      }
    });
  }

  if (asetPeriodSelect) {
    asetPeriodSelect.addEventListener('change', function () {
      asetCalculated = false;
      renderAsetTable();
    });
  }

  if (asetCalcBtn) {
    asetCalcBtn.addEventListener('click', function () {
      asetCalculated = true;
      renderAsetTable();
    });
  }

  /* 3d. Laporan Simulation Controls */
  document.querySelectorAll('[data-laporan-sheet]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var sheet = btn.getAttribute('data-laporan-sheet');
      document.querySelectorAll('[data-laporan-sheet]').forEach(function (b) {
        var active = b.getAttribute('data-laporan-sheet') === sheet;
        b.setAttribute('aria-pressed', String(active));
        b.className =
          'min-h-8 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ' +
          (active ? 'bg-[#006B38] text-white' : 'text-[#3B5347]');
      });
      var heading = document.getElementById('laporan-sheet-heading');
      var ringkasan = document.getElementById('laporan-rows-ringkasan');
      var lokasi = document.getElementById('laporan-rows-lokasi');
      if (heading) {
        heading.textContent =
          sheet === 'ringkasan'
            ? 'Ringkasan Nilai Persediaan Organisasi'
            : 'Rincian HPP · Gudang Pusat';
      }
      if (ringkasan) ringkasan.classList.toggle('hidden', sheet !== 'ringkasan');
      if (lokasi) lokasi.classList.toggle('hidden', sheet !== 'lokasi');
    });
  });

  /* 3e. Akses RBAC Simulation Controls */
  document.querySelectorAll('[data-akses-role]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var idx = Number(btn.getAttribute('data-akses-role'));
      var role = ROLES_DATA[idx];
      if (!role) return;

      document.querySelectorAll('[data-akses-role]').forEach(function (b) {
        var active = Number(b.getAttribute('data-akses-role')) === idx;
        b.setAttribute('aria-pressed', String(active));
        b.className =
          'cursor-pointer rounded-xl border px-3 py-2 text-left text-xs transition-all ' +
          (active
            ? 'border-[#006B38] bg-[#EBF7EF] text-[#00582E]'
            : 'border-[#DCE7E0] bg-white text-[#3F584C] hover:border-[#BFD7C8]');
      });

      var heading = document.getElementById('akses-role-heading');
      var typeBadge = document.getElementById('akses-role-type');
      var permsList = document.getElementById('akses-perms-list');

      if (heading) heading.textContent = 'Izin untuk ' + role.name;
      if (typeBadge) typeBadge.textContent = 'Jenis: ' + role.type;
      if (permsList) {
        permsList.innerHTML = role.perms
          .map(function (perm) {
            var badgeClass = perm.allowed
              ? 'bg-[#E6F6EC] text-[#006B38]'
              : 'bg-[#EEF2F0] text-[#42584E]';
            var badgeLabel = perm.allowed ? 'Diizinkan' : 'Dibatasi';
            return (
              '<div class="flex items-center justify-between rounded-lg border border-[#ECF2EE] bg-white px-3 py-2 text-xs">' +
              '<span class="text-[#1F372C]">' + escapeHtml(perm.label) + '</span>' +
              '<span class="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ' + badgeClass + '">' +
              badgeLabel +
              '</span>' +
              '</div>'
            );
          })
          .join('');
      }
    });
  });

  /* 4. Workflow 5-Step Pipeline */
  var activeWorkflowIndex = 0;
  var checkCircleMintSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mt-0.5 h-4 w-4 shrink-0 text-[#3AC08A]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>';

  function setWorkflowStep(idx) {
    activeWorkflowIndex = ((idx % WORKFLOW_STEPS.length) + WORKFLOW_STEPS.length) % WORKFLOW_STEPS.length;
    var step = WORKFLOW_STEPS[activeWorkflowIndex];

    document.querySelectorAll('[data-workflow-step]').forEach(function (btn) {
      var bIdx = Number(btn.getAttribute('data-workflow-step'));
      var active = bIdx === activeWorkflowIndex;
      btn.setAttribute('aria-pressed', String(active));
      btn.className =
        'group relative flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all ' +
        (active
          ? 'border-[#8DC600]/80 bg-[#0D3D27] shadow-[0_14px_34px_-14px_rgba(0,0,0,0.65)]'
          : 'border-white/15 bg-white/[0.04] hover:border-white/30 hover:bg-white/[0.08]');

      var numEl = btn.querySelector('[data-wf-num]');
      var codeEl = btn.querySelector('[data-wf-code]');
      if (numEl) {
        numEl.className = 'font-mono text-xs font-bold ' + (active ? 'text-[#9BE04D]' : 'text-emerald-100');
      }
      if (codeEl) {
        codeEl.className =
          'rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ' +
          (active ? 'bg-[#8DC600] text-[#052215]' : 'bg-white/15 text-emerald-50');
      }
    });

    var badgeEl = document.getElementById('workflow-badge');
    var titleEl = document.getElementById('workflow-title');
    var summaryEl = document.getElementById('workflow-summary');
    var triggerEl = document.getElementById('workflow-trigger');
    var outcomesEl = document.getElementById('workflow-outcomes');
    var counterEl = document.getElementById('workflow-counter');

    if (badgeEl) badgeEl.textContent = 'Tahap ' + step.number + ' · ' + step.docExample;
    if (titleEl) titleEl.textContent = step.title;
    if (summaryEl) summaryEl.textContent = step.summary;
    if (triggerEl) triggerEl.textContent = step.autoTrigger;
    if (counterEl) {
      counterEl.textContent = 'Langkah ' + (activeWorkflowIndex + 1) + ' dari ' + WORKFLOW_STEPS.length;
    }

    if (outcomesEl) {
      outcomesEl.innerHTML = step.outcomes
        .map(function (o) {
          return (
            '<li class="flex items-start gap-2.5 text-sm text-emerald-50">' +
            checkCircleMintSvg +
            '<span>' + escapeHtml(o) + '</span>' +
            '</li>'
          );
        })
        .join('');
    }

    retriggerAnimation(document.getElementById('workflow-spotlight'));
  }

  document.querySelectorAll('[data-workflow-step]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setWorkflowStep(Number(btn.getAttribute('data-workflow-step')));
    });
  });

  var wfNextBtn = document.getElementById('workflow-next-btn');
  if (wfNextBtn) {
    wfNextBtn.addEventListener('click', function () {
      setWorkflowStep(activeWorkflowIndex + 1);
    });
  }

  /* 5. Reports 7-Item Live Preview */
  document.querySelectorAll('[data-report-id]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-report-id');
      var report = REPORTS_MAP[id];
      if (!report) return;

      document.querySelectorAll('[data-report-id]').forEach(function (b) {
        var active = b.getAttribute('data-report-id') === id;
        b.setAttribute('aria-pressed', String(active));
        b.className =
          'flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all ' +
          (active
            ? 'border-[#006B38] bg-[#006B38] text-white shadow-[0_12px_28px_-14px_rgba(0,107,56,0.75)]'
            : 'border-[#DFE9E3] bg-white text-[#142B20] hover:border-[#B5D3C1]');

        var cat = b.querySelector('[data-report-cat]');
        var desc = b.querySelector('[data-report-desc]');
        var chev = b.querySelector('[data-report-chev]');
        if (cat) {
          cat.className =
            'rounded-full px-2 py-0.5 text-[10px] font-semibold ' +
            (active ? 'bg-white text-[#00582E]' : 'bg-[#E8F4EC] text-[#006B38]');
        }
        if (desc) {
          desc.className = 'mt-0.5 truncate text-xs ' + (active ? 'text-emerald-50' : 'text-[#3F584C]');
        }
        if (chev) {
          chev.setAttribute(
            'class',
            'h-4 w-4 shrink-0 transition-transform ' +
              (active ? 'translate-x-0.5 text-white' : 'text-[#455F52]')
          );
        }
      });

      var formatEl = document.getElementById('report-format');
      var titleEl = document.getElementById('report-title');
      var descEl = document.getElementById('report-description');
      var metricEl = document.getElementById('report-metric');
      var metricLabelEl = document.getElementById('report-metric-label');
      var theadRow = document.getElementById('report-thead-row');
      var tbody = document.getElementById('report-tbody');

      if (formatEl) formatEl.textContent = report.format;
      if (titleEl) titleEl.textContent = report.title;
      if (descEl) descEl.textContent = report.description;
      if (metricEl) metricEl.textContent = report.highlightMetric;
      if (metricLabelEl) metricLabelEl.textContent = report.highlightLabel;

      if (theadRow) {
        theadRow.innerHTML = report.columns
          .map(function (col, idx) {
            var align = idx === report.columns.length - 1 ? ' text-right' : '';
            return '<th scope="col" class="px-4 py-3' + align + '">' + escapeHtml(col) + '</th>';
          })
          .join('');
      }

      if (tbody) {
        tbody.innerHTML = report.rows
          .map(function (row) {
            var cells = row
              .map(function (cell, idx) {
                var cls =
                  idx === 0
                    ? 'font-mono font-semibold text-[#0D1F17]'
                    : idx === row.length - 1
                      ? 'text-right font-mono font-bold text-[#006B38]'
                      : 'text-[#354E42]';
                return '<td class="px-4 py-3 ' + cls + '">' + escapeHtml(cell) + '</td>';
              })
              .join('');
            return '<tr class="hover:bg-[#FAFDFB]">' + cells + '</tr>';
          })
          .join('');
      }

      retriggerAnimation(document.getElementById('report-preview-body'));
    });
  });

  /* 6. Pricing Billing Toggle & FAQ Accordion */
  document.querySelectorAll('[data-billing]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.getAttribute('data-billing');
      var isAnnual = mode === 'annual';

      document.querySelectorAll('[data-billing]').forEach(function (b) {
        var bMode = b.getAttribute('data-billing');
        var active = bMode === mode;
        b.setAttribute('aria-pressed', String(active));
        var base =
          bMode === 'annual'
            ? 'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all '
            : 'min-h-10 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ';
        b.className =
          base + (active ? 'bg-[#006B38] text-white' : 'text-[#3B5347] hover:text-[#006B38]');
      });

      var saveBadge = document.getElementById('billing-save-badge');
      if (saveBadge) {
        saveBadge.className =
          'rounded-full px-2 py-0.5 text-[10px] font-bold ' +
          (isAnnual ? 'bg-[#8DC600] text-[#052215]' : 'bg-[#E7F5EC] text-[#006B38]');
      }

      var starterEl = document.getElementById('price-starter');
      var businessEl = document.getElementById('price-business');
      if (starterEl) starterEl.textContent = isAnnual ? '239.000' : '299.000';
      if (businessEl) businessEl.textContent = isAnnual ? '639.000' : '799.000';
    });
  });

  var openFaqIdx = 0;
  document.querySelectorAll('[data-faq-trigger]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var idx = Number(btn.getAttribute('data-faq-trigger'));
      openFaqIdx = openFaqIdx === idx ? -1 : idx;

      document.querySelectorAll('[data-faq-trigger]').forEach(function (b) {
        var bIdx = Number(b.getAttribute('data-faq-trigger'));
        var isOpen = bIdx === openFaqIdx;
        b.setAttribute('aria-expanded', String(isOpen));

        var panel = document.getElementById('faq-content-' + bIdx);
        var chev = b.querySelector('[data-faq-chevron]');
        if (panel) panel.classList.toggle('hidden', !isOpen);
        if (chev) {
          chev.setAttribute(
            'class',
            'h-5 w-5 shrink-0 text-[#006B38] transition-transform duration-200' +
              (isOpen ? ' rotate-180' : '')
          );
        }
      });
    });
  });

  /* 7. Demo Modal */
  var demoModal = document.getElementById('demo-modal');
  var demoForm = document.getElementById('demo-form');
  var demoSuccess = document.getElementById('demo-success');
  var demoModalTitle = document.getElementById('demo-modal-title');
  var demoCloseBtn = document.getElementById('demo-close-btn');
  var demoResetBtn = document.getElementById('demo-reset-btn');
  var lastFocusedElement = null;

  function openDemoModal(planName) {
    if (!demoModal) return;
    lastFocusedElement = document.activeElement;
    setMobileMenu(false);

    if (demoModalTitle) {
      demoModalTitle.textContent = planName
        ? 'Mulai dengan Paket ' + planName
        : 'Jadwalkan Demo & Uji Coba 14 Hari';
    }
    if (demoForm) demoForm.classList.remove('hidden');
    if (demoSuccess) demoSuccess.classList.add('hidden');

    demoModal.classList.remove('hidden');
    demoModal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    if (demoCloseBtn) demoCloseBtn.focus();
  }

  function closeDemoModal() {
    if (!demoModal) return;
    demoModal.classList.add('hidden');
    demoModal.classList.remove('flex');
    document.body.style.overflow = '';

    if (demoForm) {
      demoForm.reset();
      demoForm.classList.remove('hidden');
    }
    if (demoSuccess) demoSuccess.classList.add('hidden');

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll('[data-open-demo]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var plan = btn.getAttribute('data-plan') || '';
      openDemoModal(plan);
    });
  });

  if (demoCloseBtn) demoCloseBtn.addEventListener('click', closeDemoModal);
  if (demoResetBtn) demoResetBtn.addEventListener('click', closeDemoModal);

  if (demoModal) {
    demoModal.addEventListener('click', function (e) {
      if (e.target === demoModal) closeDemoModal();
    });
  }

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && demoModal && !demoModal.classList.contains('hidden')) {
      closeDemoModal();
    }
  });

  document.querySelectorAll('[data-demo-module]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var pressed = chip.getAttribute('aria-pressed') === 'true';
      var next = !pressed;
      chip.setAttribute('aria-pressed', String(next));
      chip.className =
        'cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ' +
        (next
          ? 'border-[#006B38] bg-[#E8F6EC] text-[#00582E]'
          : 'border-[#CFE0D6] bg-white text-[#3F584C] hover:border-[#006B38]/50');
    });
  });

  if (demoForm) {
    demoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = document.getElementById('demo-name');
      var emailInput = document.getElementById('demo-email');
      var companyInput = document.getElementById('demo-company');

      var cName = document.getElementById('demo-confirm-name');
      var cEmail = document.getElementById('demo-confirm-email');
      var cCompany = document.getElementById('demo-confirm-company');

      if (cName && nameInput) cName.textContent = nameInput.value;
      if (cEmail && emailInput) cEmail.textContent = emailInput.value;
      if (cCompany && companyInput) cCompany.textContent = companyInput.value;

      demoForm.classList.add('hidden');
      if (demoSuccess) demoSuccess.classList.remove('hidden');
    });
  }

  /* 8. Dynamic Footer Year */
  var yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
