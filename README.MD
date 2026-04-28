# 🌸 Bloomit — Habit Tracker

Website habit tracker interaktif berbasis web. Bangun kebiasaan baik, satu hari dalam satu waktu.

---

## 📌 Teknologi yang Digunakan

| Komponen | Deskripsi |
|----------|-----------|
| **HTML5** | Struktur halaman |
| **CSS3** | Styling, animasi, responsive |
| **JavaScript** | Logika, interaksi, kalkulasi |
| **localStorage** | Penyimpanan data di browser |

---

## ✨ Fitur Utama

🌿 **Habit Management** — Tambah, edit, hapus habit dengan kustomisasi emoji, warna & target harian

✅ **Daily Check-In** — Tandai habit selesai setiap hari + animasi confetti 🎉

🔥 **Streak Counter** — Hitung hari berturut-turut kamu konsisten

😊 **Mood Check-In** — Catat mood harian & lihat riwayatnya

🏆 **Badge System** — Unlock 6 badge berdasarkan pencapaian

📊 **Statistik** — Progress ring, weekly chart, heatmap 30 hari

🎨 **Animasi** — Wave text, scroll reveal, floating flowers, confetti

📱 **Responsive** — Tampil di laptop maupun smartphone

---

## 📁 Struktur Folder

```
bloomit_habittracker/
├── index.html      # Struktur halaman
├── style.css       # Styling & animasi
├── script.js       # Logika & interaksi
└── README.md       # Dokumentasi
```

---

## 🛠️ Cara Menjalankan

**Tidak perlu instalasi apapun.**

1. Clone repo ini
```bash
git clone https://github.com/username/bloomit_habbittracker.git
```

2. Masuk ke folder
```bash
cd bloomit_habittracker
```

3. Buka `index.html` langsung di browser — selesai! ✅

> Tidak butuh server, tidak butuh internet, tidak butuh `npm install`.

---

## 🎮 Cara Menggunakan

1. **Tambah Habit** — Klik tombol `+ Add` lalu isi nama, emoji, warna, dan target harian
2. **Check Habit** — Klik tombol ✓ di kartu habit saat sudah selesai dilakukan
3. **Cek Progress** — Lihat ring progress & weekly chart di halaman Today
4. **Lihat Statistik** — Buka tab Stats untuk melihat performa & heatmap 30 hari
5. **Catat Mood** — Pilih mood harian di bagian atas dashboard

---

## ⚙️ Cara Kerja (Ringkasan)

**localStorage** — Semua data (habit, log harian, mood) disimpan langsung di browser. Tidak ada data yang dikirim ke server.

**Daily Log** — Setiap kali habit diceklis, data disimpan dengan format `{tanggal: {habitId: jumlahSelesai}}`. Otomatis reset setiap hari baru.

**Streak** — Dihitung mundur dari hari ini. Berhenti saat ada hari tanpa habit selesai.

**Badge** — Dicek otomatis setiap kali data berubah berdasarkan kondisi streak & total selesai.

---

## ❗ Troubleshooting

🔧 **Data hilang** — Jangan clear browser cache/storage. Data tersimpan di localStorage browser.

🔧 **Tampilan berantakan** — Pastikan membuka file lewat browser modern (Chrome / Firefox / Edge), bukan text editor.

🔧 **Font tidak muncul** — Butuh koneksi internet sekali untuk load Google Fonts. Setelah itu bisa offline.

---

## 🧾 Lisensi

Bebas digunakan dan dimodifikasi untuk keperluan edukasi.

---

## 🤝 Kontribusi

Pull request & saran sangat diterima! 🌸