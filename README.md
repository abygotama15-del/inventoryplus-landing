# InventoryPlus.id — Landing Page Modular (HTML5, CSS3 & ES Modules)

Landing page resmi untuk **InventoryPlus.id** (*PT. Permata Inovasi Digital, Denpasar, Bali*) — Sistem Manajemen Persediaan, Pembelian (PR–PO–GR), Stock Opname, Manajemen Aset & Depresiasi, serta Laporan HPP Multi-Lokasi.

Seluruh kode dibangun menggunakan **HTML5 modular, CSS3 terpisah, dan Vanilla JavaScript (ES Modules)** tanpa *build tools* berat (tanpa Node.js/Webpack/Vite), sehingga setiap file tetap pendek, rapi, dan mudah diedit per bagian.

## Struktur Folder

```text
.
├── index.html                       # Kerangka utama halaman, SEO & JSON-LD (~105 baris)
├── sections/                        # Potongan HTML per bagian halaman
│   ├── navbar.html                  # Header navigasi, tombol Masuk & Get Started
│   ├── hero.html                    # Hero & simulasi interaktif dashboard
│   ├── metrics.html                 # Ringkasan 4 metrik kapabilitas utama
│   ├── features.html                # 5 tab modul & 5 simulasi interaktif
│   ├── workflow.html                # Pipeline 5 tahap alur PR → PO → GR → SO → HPP
│   ├── operations.html              # Showcase operasional & 3 persona tim
│   ├── reports.html                 # Pratinjau 7 laporan operasional & tata kelola
│   ├── pricing.html                 # 3 kartu paket harga dengan efek hover spotlight interaktif
│   ├── faq.html                     # Pertanyaan umum (Accordion)
│   └── footer.html                  # Banner CTA bawah & kontak PT. Permata Inovasi Digital
├── assets/
│   ├── css/
│   │   ├── tailwind.css             # Utility classes Tailwind CSS v4 terkompilasi
│   │   ├── theme.css                # Font fallback, gradien atmosfer, & animasi
│   │   └── pricing.css              # Styling efek hover spotlight kartu harga & preview lokal
│   ├── js/
│   │   ├── main.js                  # Entry point utama pemuat bagian & modul
│   │   ├── utils/
│   │   │   └── dom.js               # Fungsi helper format Rupiah, escape HTML, & animasi
│   │   ├── data/
│   │   │   ├── workspace-data.js    # Data simulasi hero dashboard
│   │   │   ├── features-data.js     # Data 5 modul fitur, depresiasi aset, & RBAC
│   │   │   ├── workflow-data.js     # Data 5 tahap alur operasional
│   │   │   ├── reports-data.js      # Data 7 laporan operasional
│   │   │   └── pricing-data.js      # Konfigurasi harga paket & email tujuan
│   │   └── modules/
│   │       ├── loader.js            # Pemuat paralel sections/*.html & kompatibilitas Live Server
│   │       ├── navbar.js            # Sticky header & menu navigasi mobile
│   │       ├── hero.js              # Interaksi simulasi hero & notifikasi stok rendah
│   │       ├── features.js          # Kontrol tab fitur & simulasi modul
│   │       ├── workflow.js          # Kontrol langkah alur operasional
│   │       ├── reports.js           # Kontrol pratinjau 7 laporan
│   │       ├── pricing.js           # Toggle harga Bulanan/Tahunan & generator email CTA
│   │       └── faq.js               # Kontrol accordion FAQ & tahun otomatis footer
│   └── images/                      # Ikon, gambar responsif (AVIF/WebP/PNG), & screenshot
└── README.md
```

## Cara Menjalankan Secara Lokal

Karena halaman memuat potongan `sections/*.html` dan modul JavaScript (`type="module"`), jalankan melalui server lokal ringan (bukan klik dua kali langsung dari File Explorer `file:///`):

1. **Menggunakan VS Code (Paling Mudah):**
   Pasang ekstensi **Live Server**, lalu klik kanan pada `index.html` → pilih **Open with Live Server**.
2. **Menggunakan Python di Terminal:**
   ```bash
   python -m http.server 8000
   ```
   Lalu buka `http://localhost:8000` di browser.

## Cara Menggabungkan dengan Sistem `admin.inventoryplus.id`

Karena sistem aplikasi utama sudah berjalan di subdomain `https://admin.inventoryplus.id/auth/login`, kode landing page ini **tidak perlu digabung ke dalam source code aplikasi utama**:

1. Upload seluruh isi folder proyek ini ke hosting domain utama **`inventoryplus.id`** (misalnya folder `public_html`, atau tayangkan gratis melalui **Cloudflare Pages / GitHub Pages / Vercel** lalu arahkan DNS `inventoryplus.id`).
2. Seluruh tombol **Masuk / Login Aplikasi** sudah otomatis mengarah ke `https://admin.inventoryplus.id/auth/login`.
3. Seluruh tombol **Get Started** menggulir ke kalkulator `#harga`, dan tombol pemilihan paket otomatis membuka draf email terstruktur ke `codebasedigitalsolutions@gmail.com`.
