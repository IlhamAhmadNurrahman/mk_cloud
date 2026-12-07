
const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Endpoint utama
app.get("/", (req, res) => {
    res.send("Backend berhasil berjalan di WSL!");
});

// Endpoint API untuk mengambil data
app.get("/api/data", (req, res) => {
    res.json({
        status: "success",
        pesan: "API backend aktif",
        data: {
            suhu: 30,
            kelembapan: 65
        }
    });
});

// Endpoint API untuk menerima data
app.post("/api/data", (req, res) => {
    res.json({
        status: "success",
        pesan: "Data berhasil diterima",
        data: req.body
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend berjalan di port ${PORT}`);
});
