# Tugas WebSocket - Aplikasi Chat Real-Time

Aplikasi chat sederhana yang memakai protokol WebSocket dengan Node.js.
Beberapa pengguna bisa terhubung sekaligus dan saling berkirim pesan secara real-time.

## Fitur
- Chat real-time antar banyak client
- Ganti nama pengguna
- Notifikasi saat pengguna masuk atau keluar
- Status koneksi (terhubung / terputus)

## Teknologi
- Node.js
- Library `ws` (WebSocket untuk Node.js)
- HTML dan JavaScript (client di browser)

## Persyaratan
- Node.js versi LTS (unduh di https://nodejs.org)

## Cara Menjalankan

1. Clone atau unduh repository ini, lalu buka foldernya di terminal.

2. Install library yang dibutuhkan:
   ```
   npm install ws
   ```

3. Jalankan server:
   ```
   node server.js
   ```
   Jika berhasil, muncul tulisan:
   `Server WebSocket berjalan di ws://localhost:8080`

4. Buka file `client.html` di browser (klik dua kali, atau pakai Live Server di VS Code).

5. Buka `client.html` di **dua tab** browser, lalu kirim pesan dari salah satu tab.
   Pesan akan muncul di kedua tab.

6. Untuk menghentikan server, tekan `Ctrl + C` di terminal.

## Struktur File
| File | Keterangan |
|---|---|
| `server.js` | Server WebSocket (port 8080) |
| `client.html` | Tampilan chat di browser |
| `package.json` | Daftar dependensi proyek |

## Cara Kerja Singkat
1. Client terhubung ke server lewat `new WebSocket("ws://localhost:8080")`.
2. Server menerima koneksi pada event `connection`.
3. Saat client mengirim pesan, server menyebarkannya (broadcast) ke semua client yang terhubung.

## Identitas
- Nama : (isi nama kamu)
- NIM  : (isi NIM kamu)
- Mata Kuliah : Pemrograman Jaringan
