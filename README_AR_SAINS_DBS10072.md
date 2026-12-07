# ELEMEN REALITI TERIMBUH (WebAR) — BUKU SAINS KEJURUTERAAN (DBS10072 V181126)
## Topik 5: Prinsip Pascal — Jek Hidraulik Industri (PDF M/S 35 • Label Kaki 33/47)

Folder ini dibangunkan secara berasingan tanpa mengusik sebarang fail asal di dalam `EBOOK_sains_DBS10072/`.

---

## 1. Struktur Fail & Fungsi

```
EBOOK_sains_DBS10072_AR/
├── index.html                        # Portal Utama WebAR (Dwibahasa BM/EN)
├── ar_kamera.html                    # Mod Kamera WebAR (AR.js Barcode ID: 5)
├── simulasi_3d.html                  # Mod Simulasi 3D Interaktif 360° (Tanpa Marker)
├── START_AR_SERVER.bat               # Lancar pelayan tempatan http://localhost:8080
├── js/
│   └── pascal_3d_scene.js            # Enjin model 3D Jek Hidraulik, kereta & fizik Pascal
├── libs/                             # Pustaka tempatan luar talian (A-Frame 1.5, AR.js 3.4.8, QRCode)
├── assets/                           # Buku terbaru V181126 yang dimuat naik pengguna
└── 01_MARKER_UNTUK_MASUK_BUKU/       # Aset Marker sedia masuk ke dalam Canva / buku
    ├── Kad_Marker_AR_Pascal_Kompak_V181126.png # Kad kompak muat tepat di ruang kanan Contoh 5.5
    ├── Kad_Marker_AR_Pascal_V181126.png        # Kad penuh lebar (1080×620 px)
    ├── Kad_Marker_AR_Pascal_V181126_Cetak.pdf  # Helaian ujian cetakan A4
    ├── marker_3x3_hamming_id5_clean.png        # Gambar marker mentah dengan sempadan putih bersih
    └── Penjana_QR_dan_Kad_Marker.html          # Alat masukkan Kod QR pautan anda ke dalam kad PNG
```

---

## 2. Cara Masukkan Marker ke Dalam Buku Sains (Muka Surat 29)

1. Muat naik keseluruhan folder `EBOOK_sains_DBS10072_AR` ke mana-mana hosting statik percuma seperti **Netlify Drop (`https://app.netlify.com/drop`)** atau **GitHub Pages** supaya telefon pelajar boleh membuka kamera melalui pautan **HTTPS**.
2. Salin pautan HTTPS yang diberikan (contoh: `https://nama-projek.netlify.app/ar_kamera.html`).
3. Buka fail `01_MARKER_UNTUK_MASUK_BUKU/Penjana_QR_dan_Kad_Marker.html`, tampal pautan anda, klik **Kemaskini Kad & QR**, kemudian klik **Muat Turun Kad PNG (300 DPI)**.
4. Masukkan imej kad PNG tersebut ke ruang kosong pada **Muka Surat 29 (Prinsip Pascal)** di dalam Canva atau fail e-buku Sains anda.

> **Penting:** Semasa memasukkan kad atau marker ke dalam Canva/buku, **jangan crop tepi putih** di sekeliling kotak hitam marker kerana enjin AR memerlukan sempadan putih (*quiet zone*) tersebut untuk mengesan bucu marker.

---

## 3. Cara Menguji Sekarang di Komputer

1. Klik dua kali **`START_AR_SERVER.bat`**.
2. Pelayar web akan membuka `http://localhost:8080/index.html`.
3. Pilih **Mod 1: Kamera WebAR** untuk menguji pengimbasan marker (cetak `Kad_Marker_AR_Pascal_MS29_Cetak.pdf` atau paparkan `marker_3x3_hamming_id5_clean.png` pada skrin telefon di hadapan webcam komputer).
4. Atau pilih **Mod 2: Simulasi 3D Interaktif** untuk melihat dan mengawal animasi Jek Hidraulik 3D secara terus tanpa kamera!
