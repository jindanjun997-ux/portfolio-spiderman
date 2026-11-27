# PARISEIII! — Spider-Verse Portfolio

Website portofolio statis dengan HTML, CSS, JavaScript, dan animasi laba-laba 3D menggunakan Three.js.

## Menjalankan secara lokal
1. Ekstrak ZIP.
2. Buka folder proyek menggunakan VS Code.
3. Jalankan `index.html` dengan ekstensi Live Server, atau gunakan server lokal.
4. Pastikan perangkat terhubung internet agar Three.js dan Google Fonts dari CDN dapat dimuat.

> Catatan: membuka `index.html` langsung mungkin dibatasi browser untuk JavaScript module. Gunakan Live Server.

## Upload ke GitHub Pages
1. Buat repository GitHub baru, misalnya `portfolio-spiderman`.
2. Upload seluruh isi folder ini (jangan hanya file ZIP).
3. Pastikan `index.html` berada di root repository.
4. Buka **Settings → Pages**.
5. Pada **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
7. Tunggu proses deployment, lalu buka URL GitHub Pages yang ditampilkan.

## Personalisasi
- Ganti bagian profil placeholder di `index.html` dengan foto kamu.
- Ganti teks About, Skills, dan Projects dengan informasi asli.
- Ganti `hello@example.com` pada tombol email dengan alamat email yang ingin ditampilkan.
- Jika ingin menambahkan gambar, letakkan di folder `assets/` lalu panggil dari HTML/CSS.

## Catatan teknis
- Animasi laba-laba dibuat secara prosedural dengan Three.js, jadi tidak membutuhkan file model 3D tambahan.
- Three.js dimuat dari jsDelivr CDN; koneksi internet diperlukan saat membuka website.
- Hormati preferensi reduced motion perangkat; animasi 3D dinonaktifkan bila pengaturan tersebut aktif.
