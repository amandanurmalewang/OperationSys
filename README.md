# Operation Sys

Sistem internal tim Operation PT. Wisata Halal Indonesia — web statis (HTML/JS) dengan **Firebase** (Login + Firestore) dan di-host di **Vercel**.

- Login hanya lewat Google, hanya untuk email yang didaftarkan Super Admin
- Role: **Super Admin** (kelola user, log aktivitas, impor/ekspor), **Owner** (Bapak: approve quotation) dan **Staff**
- **Log aktivitas**: siapa mengubah apa, kapan, nilai sebelum → sesudah (hanya bisa ditambah, tidak bisa diubah/dihapus)
- Tidak ada build step: isi folder `public/` langsung disajikan
- **Itinerary Series Leisure**: isi kode tour, penerbangan, tabel per hari (program, makan, hotel, transport), rincian biaya, dan ketentuan, lalu klik **Cetak / PDF** untuk dokumen berkop WHI. Gambar kop ada di `public/img/kop-header.png` dan `public/img/kop-footer.png` (ganti file ini untuk mengubah kop).

```
public/            situs (index.html, js/app.js, js/main.js, js/config.js)
firestore.rules    aturan keamanan database  ← wajib di-deploy
firebase.json      konfigurasi deploy rules
vercel.json        konfigurasi Vercel (output = public/)
```

## Langkah setup (±20 menit)

### 1. Naikkan ke GitHub (akun yang dipilih)
Buat repo kosong **private** di GitHub, lalu dari folder project:
```bash
git init -b main
git add .
git commit -m "Initial commit: Operation Sys"
git remote add origin https://github.com/<akun>/<nama-repo>.git
git push -u origin main
```
> Repo hanya berisi kode. Data operasional (`data-awal*.json`, file cadangan) sudah di-`.gitignore`.

### 2. Firebase
1. <https://console.firebase.google.com> → **Add project**.
2. **Build → Authentication → Get started** → aktifkan provider **Google** saja (Email/Password tidak dipakai, biarkan nonaktif).
3. **Build → Firestore Database → Create database** → pilih *Production mode*, lokasi `asia-southeast2 (Jakarta)`.
4. **Project settings → General → Your apps → Web (`</>`)** → daftarkan app → salin objek `firebaseConfig` ke `public/js/config.js`, lalu commit & push. (Config ini bukan rahasia; keamanan ada di rules.)
5. **Deploy rules** — pilih salah satu:
   - Console: Firestore → tab **Rules** → tempel isi `firestore.rules` → **Publish**.
   - CLI: `npm i -g firebase-tools && firebase login && firebase use --add && firebase deploy --only firestore:rules`
6. Cek rules di tab Rules → **Rules Playground** (lihat bagian *Uji rules* di bawah).

### 3. Vercel
1. <https://vercel.com/new> → import repo GitHub.
2. **Framework Preset: Other**. Build Command & Install Command dikosongkan. **Output Directory: `public`** (sudah diatur di `vercel.json`). → **Deploy**.
3. Salin domain hasil deploy (mis. `xxx.vercel.app`) lalu tambahkan di Firebase: **Authentication → Settings → Authorized domains → Add domain**. Tanpa ini tombol "Masuk dengan Google" akan error `unauthorized-domain`.

### 4. Pertama kali dipakai
1. Buka website → **Masuk dengan Google** memakai `amandanurmalewang@gmail.com` (Super Admin).
2. Menu **PENGATURAN → Impor / Ekspor Data** → unggah `data-awal.json` → **Impor** (sekali saja).
3. **PENGATURAN → Kelola User** → tambahkan email tim (role Staff). Minta mereka membuka website, pilih **Daftar** dengan email yang sama (atau Google), dan klik link verifikasi di email.
4. Pantau aktivitas di **PENGATURAN → Log Aktivitas**.

## Hak akses

| | Super Admin | Staff |
|---|---|---|
| Lihat & ubah semua data operasional | ✅ | ✅ |
| Kelola User, Log Aktivitas, Impor/Ekspor | ✅ | ❌ |
| Mengubah / menghapus log | ❌ | ❌ |

**Tour Leader**: role khusus yang hanya membuka menu TOUR LEADER untuk grupnya sendiri (Halper, Pre Departure, Dokumen Trip, Allowance & Fee), hanya melihat, kecuali **Revisi** Halper yang sudah dikirim. Di Kelola User, hubungkan akun ke nama Tour Leader yang sama dengan di Monthly Report. TL tidak menerima data timelimit, seat, maupun catatan grup. Pembatasannya dijaga `firestore.rules` lewat field `_tlv` yang diisi otomatis setiap kali Staff menyimpan data. **Urutan mengaktifkan:** (1) Publish `firestore.rules`, (2) Super Admin / Staff membuka aplikasi sekali, (3) tambahkan user Tour Leader.

Super Admin utama ditentukan di **dua tempat** yang harus sama: `public/js/config.js` (`SUPER_EMAIL`) dan fungsi `isRoot()` di `firestore.rules`. Super Admin tambahan bisa dibuat dari menu Kelola User (role *Super Admin*).

## Approval Owner pada Quotation
Semua Quotation (Series dan Incentive, Umroh dan Leisure) punya kotak **Approval Owner**. Alurnya: tim klik **Ajukan ke Owner** (status Diajukan) → Owner membuka Dashboard › Menunggu Approval → **Approve** (nama dan tanggal-jam terisi otomatis, status Released) atau **Revisi** + catatan (kembali ke Draft). Kalau angka quotation diubah setelah diajukan atau disetujui, approval otomatis dihapus dan harus diajukan ulang.
Owner didaftarkan di Kelola User dengan role **Owner**. Super Admin utama juga boleh approve sebagai cadangan. Aturan di `firestore.rules` memastikan hanya Owner yang bisa menulis keputusan approval; staff hanya bisa mengajukan. **Setelah mengganti `firestore.rules`, klik Publish di Firebase Console.**

## Approval Invoice
Menu **FOLDER → Penawaran LA & Invoice**, kolom **Approval** (juga di Dashboard). Alurnya: tim klik **Ajukan approval** → **Manager Operation** (Super Admin utama) approve → **Finance** approve → Disetujui. Keduanya bisa **Minta revisi** dengan catatan. Kalau isi invoice (vendor, nomor, nominal, jatuh tempo, grup, file, link) diubah setelah diajukan atau disetujui, approval otomatis dihapus. Invoice yang sudah disetujui hanya bisa dihapus Super Admin.
Finance didaftarkan di Kelola User dengan role **Finance**; akses lainnya sama dengan Staff. **Publish ulang `firestore.rules`** supaya urutan dan hak approve dijaga oleh database, bukan hanya oleh tampilan. Centang *Dicek Operation / Rizal / Ka Yun* tetap ada sebagai catatan dan bukan approval.

## Tour Operation File (Series & Incentive)

Menu **PRODUCT → Tour Operation Series File** dan **INCENTIVE → Tour Operation Incentive File**: satu tempat berkas per grup, ditambah tab **Semua Penawaran LA** untuk mencari penawaran dari semua Land Operator.

1. **Penawaran LA**: tarik banyak file sekaligus (semua tipe, maks 15 MB per file) atau tempel link Google Drive. Judul diambil dari nama file, Land Operator ditebak dari nama file. PDF, gambar, Word (.docx), Excel, dan teks bisa dilihat langsung; tipe lain diunduh. Penawaran tidak pernah ikut ke Dokumen Trip.
2. **SELLING ITTIN**: terisi otomatis dari itinerary grup (bukan CANCEL), masuk ke TOUR LEADER → Dokumen Trip setelah **Go Ahead** di Timelimit atau di menu ini.
3. **Final Ittin**: salinan SELLING ITTIN yang bisa diubah tanpa mengubah aslinya. Tombol **Perbedaan** menampilkan bedanya per hari dan per kata.
4. **Other File**: tiket kereta, voucher, dll. Ceklis **Kirim ke TL** (juga ada di Final Ittin) memunculkan berkas di Dokumen Trip.

**Wajib deploy ulang `firestore.rules`**: isi file disimpan di koleksi baru `fileParts` (potongan ±900 KB, hanya dibaca saat berkas dibuka). Sebelum aturan ini di-deploy, hanya file sampai ±650 KB yang bisa diunggah. Isi file di `fileParts` tidak ikut di cadangan JSON, dan memakai kuota Firestore gratis (total 1 GB).

`public/js/vendor/` berisi mammoth 1.13.1 (Word) dan SheetJS 0.18.5 (Excel) untuk pratinjau, dijalankan di iframe sandbox.

## Halper (hal-hal perhatian)
Menu **DOCUMENT → Halper**: tim Document membuat Halper per grup dengan tampilan buku Halper WHI (A4), lalu klik **Sudah sesuai, kirim ke TL** (atau ceklis **Kirim ke TL** di daftar). Setelah dikirim, Halper muncul di **TOUR LEADER → Halper** dan **Dokumen Trip**. Kalau isinya diubah lagi, Tour Leader tetap melihat isi lama sampai dikirim ulang.

- **Tour Leader** hanya menerima yang sudah dikirim Product, Incentive, dan Document (Dokumen Trip tidak bisa ditambah manual), dan bisa klik **Revisi** pada Halper yang diterima. Tim Document melihat status **Direvisi TL**.
- **Otomatis dari Final Ittin**: maskapai, penerbangan, bagasi, tanggal tour, itinerary. Dibaca langsung, jadi ikut berubah kalau Final Ittin diubah, juga setelah Halper dikirim. Urutannya: Final Ittin yang sudah dikirim ke TL, lalu Final Ittin terbaru, lalu SELLING ITTIN. Final Ittin berupa file unggahan tidak bisa dibaca.
- **Diisi tim Document**: titik pertemuan, mata uang, dokumen, internet, colokan, cuaca, hal penting, perlengkapan, foto. Isi bisa disalin dari Halper grup lain.
- **Format per negara**: Jepang, Korea, China, Eropa, dan Umum sudah tersedia dan dipilih otomatis dari destinasi grup. Klik nama format di atas daftar untuk mengubahnya, atau **+ Format baru**. Aturan negara di format bawaan dicek Desember 2026; cek ulang secara berkala.
- Foto disimpan di `fileParts`. Gambar bawaan ada di `public/img/halper/`.

## Analisa Penjualan & saran grup
Menu **REPORT → Analisa Penjualan** merekap otomatis per bulan dan per tahun: rute/paket paling laku, highlight rute, maskapai, tour leader favorit, bulan dan tanggal favorit, serta **Saran grup** tahun berikutnya. Halaman ini hanya membaca data. Isi *Actual Seat* dan *Tour Leader* di Monthly Report, dan nilai TL di Report After Trip, supaya hasilnya akurat. Tanggal libur tahun yang belum ada di Master Data → Hari Libur dihitung sebagai perkiraan (bisa meleset 1–2 hari, tanpa cuti bersama).

## Uji rules (Rules Playground)
Firestore → Rules → Rules Playground. Contoh yang harus **ditolak**: `get /groups/x` tanpa autentikasi; `get /groups/x` dengan email yang tidak ada di koleksi `allowed`; `list /logs` oleh Staff; `update /logs/x` oleh siapa pun. Yang harus **diizinkan**: `get /groups/x` oleh email di `allowed` dengan `active: true` dan `email_verified: true`.

## Catatan teknis
- **Penyimpanan**: tiap perubahan ditulis ke Firestore otomatis (± 1 detik) dan disinkronkan ke user lain. Indikator ada di bawah menu (*Tersimpan ✓*).
- **Edit bersamaan**: penyimpanan per kolom (field). Jika dua orang mengubah *kolom yang sama* di data yang sama, yang terakhir menyimpan yang menang. Timelimit, Manifest, Perlengkapan, dan Master Data digabung per isian (`js/merge.js`).
- **Gagal menyimpan**: dicoba lagi otomatis (5 detik sampai 5 menit), dan browser memberi peringatan kalau halaman ditutup sebelum tersimpan.
- **Lampiran** (gambar/PDF) disimpan di dalam dokumen, batas ±650 KB per file (gambar otomatis dikecilkan). Untuk lampiran besar nanti perlu Firebase Storage (butuh paket Blaze).
- **Kuota gratis Firebase (Spark)** cukup untuk tim kecil: tiap kali halaman dibuka membaca ±1.100 dokumen (50.000 baca/hari gratis).
- **Dokumen itinerary**: tanggal tiap hari, rentang tanggal, dan jumlah hari dihitung otomatis dari *Tanggal hari ke-1*. Tidak ada foto, jadi ukuran dokumen kecil.
- Domain `fonts.googleapis.com` dipakai untuk font; bila diblokir, tampilan memakai font sistem.
