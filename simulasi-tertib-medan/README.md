# Simulasi Tertib Medan: Rumah → USU

Game simulasi edukasi untuk mengenalkan rambu, marka, dan lampu lalu lintas kepada pengguna jalan di Kota Medan. Pemain mengendarai motor dari rumah ke kampus, memilih tindakan di 14 situasi jalan, lalu melihat akibat dan dasar hukumnya.

Penyusun: [isi nama kelompok / anggota]

## Menjalankan di komputer sendiri

1. Buka folder proyek di VS Code.
2. Pasang ekstensi **Live Server** (rekomendasi muncul otomatis saat folder dibuka).
3. Klik **Go Live** di pojok kanan bawah. Halaman terbuka di browser dan otomatis dimuat ulang setiap file disimpan.

Game juga dapat dibuka langsung dengan klik dua kali `index.html`. Tidak ada langkah build dan tidak ada library tambahan. Huruf memakai Google Fonts, jadi tanpa internet tampilan tetap jalan dengan huruf bawaan.

## Struktur proyek

```
index.html                 kerangka halaman, memuat semua file di bawah
css/
  theme.css                warna dan mode terang/gelap
  style.css                tata letak dan komponen (kartu, tombol, papan skor)
  animations.css           animasi dan efek (getar layar, benturan, asap)
js/
  config.js                konstanta bersama (warna lampu, pengaturan gerak)
  utils.js                 fungsi bantu (timer, jam perjalanan)
  audio.js                 efek suara (nada benar/salah, klakson, benturan, bip pelican)
  data/scenarios.js        14 skenario: teks, pilihan, posisi motor, dasar hukum
  render.js                gambar jalan, marka, rambu, lampu, dan kendaraan (SVG)
  traffic.js               lampu lalu lintas dan mobil NPC yang mengikuti aturan
  effects.js               efek tabrakan, klakson, polisi menilang, jalur parkir
  game.js                  status permainan, papan skor, alur skenario, hasil akhir
  main.js                  titik awal program
```

Urutan pemuatan di `index.html` penting karena semua file berbagi satu lingkup global. Bila menambah file JavaScript baru, daftarkan dengan tag `<script>` di tempat yang sesuai.

## Mau mengubah apa, buka file mana

| Yang ingin diubah                            | File                                                                                         |
| -------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Teks situasi, pilihan, dampak, pasal         | `js/data/scenarios.js`                                                                       |
| Menambah skenario baru                       | `js/data/scenarios.js` (salin satu objek skenario) dan `js/render.js` bila perlu gambar baru |
| Gambar jalan, marka, rambu, lampu            | `js/render.js`                                                                               |
| Warna dan tampilan umum                      | `css/theme.css`, `css/style.css`                                                             |
| Animasi dan efek benturan                    | `css/animations.css`, `js/effects.js`                                                        |
| Suara                                        | `js/audio.js`                                                                                |
| Perilaku mobil NPC dan siklus lampu          | `js/traffic.js`                                                                              |
| Skor, peringkat, jam perjalanan, layar hasil | `js/game.js`                                                                                 |

## Deploy ke GitHub Pages

1. Buat repositori baru di github.com (misalnya `simulasi-tertib-medan`, publik, tanpa README awal).
2. Di terminal VS Code (Ctrl + `), jalankan satu kali:

```bash
git init
git add .
git commit -m "Tambah proyek simulasi tertib Medan"
git branch -M main
git remote add origin https://github.com/USERNAME/simulasi-tertib-medan.git
git push -u origin main
```

Ganti `USERNAME` dengan nama akun GitHub Anda. Saat push pertama, VS Code meminta login GitHub lewat browser. 3. Di GitHub buka **Settings → Pages**. Pada _Build and deployment_, pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**. 4. Setelah 1–2 menit, game dapat dibuka di `https://USERNAME.github.io/simulasi-tertib-medan/`.

## Alur kerja sehari-hari (VS Code ↔ GitHub)

1. Buka folder proyek di VS Code. Bila bekerja di komputer lain atau dengan teman, jalankan `git pull` dulu agar kodenya terbaru.
2. Ubah file yang diperlukan lalu simpan. Lihat hasilnya di Live Server.
3. Buka panel **Source Control** (Ctrl + Shift + G). Perubahan yang belum disimpan ke Git muncul di sana.
4. Tulis pesan commit yang menjelaskan apa yang diubah, lalu klik **Commit**.
5. Klik **Sync Changes** (atau `git push` di terminal) untuk mengirim ke GitHub.
6. GitHub Pages memperbarui situs otomatis dalam 1–2 menit. Bila tampilan belum berubah, muat ulang dengan Ctrl + F5.

Versi terminal untuk langkah 3–5:

```bash
git add .
git commit -m "Ubah teks skenario lampu merah"
git push
```

Menyimpan file di VS Code hanya mengubah salinan di komputer. Situs di internet baru berubah setelah commit dan push.

## Jika ada masalah

- **Halaman kosong setelah deploy:** buka browser, tekan F12, lihat tab Console. Nama file di GitHub Pages membedakan huruf besar dan kecil, jadi `Audio.js` dan `audio.js` dianggap berbeda.
- **Perubahan tidak muncul:** pastikan sudah push, tunggu 1–2 menit, lalu Ctrl + F5.
- **Push ditolak (rejected):** jalankan `git pull` lebih dulu, selesaikan bila ada konflik, lalu push lagi.
- **Login GitHub gagal di VS Code:** pakai **Accounts** di pojok kiri bawah VS Code, atau buat Personal Access Token di GitHub (Settings → Developer settings) dan pakai sebagai kata sandi.

## Catatan

Angka waktu dan kejadian di dalam game adalah perkiraan untuk keperluan belajar. Dasar hukum merujuk pada UU No. 22 Tahun 2009 tentang Lalu Lintas dan Angkutan Jalan. Besaran sanksi dapat berubah, jadi periksa peraturan terbaru sebelum mengutipnya.
