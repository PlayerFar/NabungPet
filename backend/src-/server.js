const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
const authRoutes = require("./routes/auth");

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({
    project: "NabungPet",
    message: "Backend berhasil dijalankan!",
    status: "OK"
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});