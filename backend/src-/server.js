
const express = require("express");
const cors = require("cors");

// panggil semua routes
const authRoutes = require("./routes/auth");
const savingsRoutes = require("./routes/savings");
const expensesRoutes = require("./routes/expenses");
const activitiesRoutes = require("./routes/activities");

// siapin aplikasi
const app = express();
const PORT = 3000;

// atur izin akses dari frontend
app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://192.168.1.13:5173"
    ]
}));

app.use(express.json());

// hubungkan semua API
app.use("/api/auth", authRoutes);
app.use("/api/savings", savingsRoutes);
app.use("/api/expenses", expensesRoutes);
app.use("/api/activities", activitiesRoutes);

// cek backend
app.get("/", (req, res) => {
    res.json({
        project: "NabungPet",
        message: "Backend berhasil dijalankan!",
        status: "OK"
    });
});

// jalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
