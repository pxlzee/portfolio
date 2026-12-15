# Portfolio PXLZ

Website portfolio Muhammad Alfarizzi Sutisna. Isinya fokus ke website dan aplikasi yang saya kerjakan, dengan status tiap proyek ditulis apa adanya.

GitHub: [github.com/pxlzee](https://github.com/pxlzee)

## Isi portfolio

| Proyek                    | Jenis                                               | Status                                        | Tautan                                           |
| ------------------------- | --------------------------------------------------- | --------------------------------------------- | ------------------------------------------------ |
| ATTIX Tensile Corporation | Website company profile                             | Live                                          | [attixtensile.my.id](https://attixtensile.my.id) |
| PT BPP Sukabumi           | Website perusahaan                                  | Live, perbaikan berlanjut                     | [ptbppsukabumi.com](https://ptbppsukabumi.com)   |
| B-Rate                    | Aplikasi akuntansi desktop offline-first untuk UMKM | Pengembangan berlanjut, versi 1.0.18          | Tidak publik                                     |
| Identifikasi kemasan obat | Prototipe aplikasi web riset                        | Prototipe riset, model belum dilatih khusus   | Tidak publik                                     |
| DataInsight Web           | Aplikasi web analisis data tanpa coding             | Tahap perencanaan, implementasi belum dimulai | Belum ada                                        |

PT BPP Sukabumi adalah website yang sudah ada, lalu saya lanjutkan dan perbaiki. Bukan website yang saya bangun dari nol.

## Fitur halaman

- Filter proyek berdasarkan Website, Aplikasi, dan Riset.
- Detail proyek dalam dialog yang bisa ditutup dengan tombol atau tombol Escape.
- Tab keahlian yang bisa dipakai dengan mouse, sentuhan, dan keyboard.
- Panel browser 3D di hero yang bergerak mengikuti pointer.
- Tata letak responsive untuk desktop dan mobile.
- Dukungan `prefers-reduced-motion` untuk mengurangi animasi.
- Konten dasar tetap terbaca bila JavaScript dimatikan.

## Menjalankan di lokal

Website ini statis. Tidak ada proses build dan tidak ada dependensi yang perlu dipasang.

Cara paling cepat, buka `index.html` langsung di browser.

Cara yang lebih mirip server sungguhan:

```bash
python3 -m http.server 4173
```

Lalu buka [http://localhost:4173](http://localhost:4173).

Alternatif dengan Node.js:

```bash
npx serve .
```

## Struktur file

```text
.
├── index.html    Struktur halaman dan metadata
├── styles.css    Tata letak, warna, animasi, dan responsive
├── script.js     Data proyek, filter, dialog, tab, dan interaksi hero
├── favicon.svg   Ikon tab browser
├── og.png        Gambar pratinjau saat tautan dibagikan
└── README.md     Dokumen ini
```

Data lima proyek ada di bagian atas `script.js`. Ubah nama, status, teknologi, dan tautan dari sana. Filter dan kartu proyek dibuat dari data tersebut.

## Catatan status

Portfolio ini sengaja tidak melebihkan status pekerjaan:

- Website yang live ditautkan langsung.
- B-Rate masih dikembangkan. Lisensi, login dan hak akses, serta unit test masih dikerjakan.
- Identifikasi kemasan obat masih prototipe riset. Dataset, anotasi, dan training model adalah tahap berikutnya.
- DataInsight Web masih perencanaan. Implementasinya belum dimulai.

## Teknologi halaman ini

HTML, CSS, dan JavaScript browser. Font dimuat dari Google Fonts. Interaksi 3D hero memakai transformasi CSS dan pointer event, jadi halaman tetap ringan tanpa library 3D tambahan.
