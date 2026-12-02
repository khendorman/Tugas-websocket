// server.js - Server WebSocket chat sederhana
// Jalankan: npm install ws && node server.js

const WebSocket = require("ws");

const PORT = 8080;
const wss = new WebSocket.Server({ port: PORT });

let jumlahClient = 0;

// Kirim pesan ke semua client yang sedang terhubung
function broadcast(data) {
  const pesan = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(pesan);
    }
  });
}

wss.on("connection", (ws) => {
  jumlahClient++;
  ws.nama = "User" + jumlahClient;
  console.log(`[+] ${ws.nama} terhubung. Total: ${wss.clients.size}`);

  // Sapa client yang baru terhubung
  ws.send(JSON.stringify({ tipe: "sistem", teks: `Selamat datang, ${ws.nama}!` }));

  // Beritahu semua client ada user baru
  broadcast({ tipe: "sistem", teks: `${ws.nama} bergabung ke chat.` });

  // Terima pesan dari client
  ws.on("message", (message) => {
    try {
      const data = JSON.parse(message);

      if (data.tipe === "nama") {
        const namaLama = ws.nama;
        ws.nama = data.nama || ws.nama;
        broadcast({ tipe: "sistem", teks: `${namaLama} mengganti nama menjadi ${ws.nama}.` });
      } else if (data.tipe === "chat") {
        console.log(`[${ws.nama}] ${data.teks}`);
        broadcast({
          tipe: "chat",
          dari: ws.nama,
          teks: data.teks,
          waktu: new Date().toLocaleTimeString("id-ID"),
        });
      }
    } catch (err) {
      console.error("Pesan tidak valid:", err.message);
    }
  });

  // Client terputus
  ws.on("close", () => {
    console.log(`[-] ${ws.nama} terputus. Total: ${wss.clients.size}`);
    broadcast({ tipe: "sistem", teks: `${ws.nama} keluar dari chat.` });
  });

  ws.on("error", (err) => console.error("Error:", err.message));
});

console.log(`Server WebSocket berjalan di ws://localhost:${PORT}`);
