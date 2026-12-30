
const supabase = require("../supabase");

// cek apakah user sudah login
const authMiddleware = async (req, res, next) => {
    try {
        // Ambil token dari header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Token tidak ditemukan. Silakan login."
            });
        }

        const token = authHeader.split(" ")[1];

        // Cek apakah token valid di Supabase
        const { data, error } = await supabase.auth.getUser(token);

        if (error || !data.user) {
            return res.status(401).json({
                message: "Token tidak valid atau sudah kedaluwarsa."
            });
        }

        // simpan data user agar bisa dipakai route lain
        req.user = data.user;
        req.accessToken = token;

        next();

    } catch (error) {
        return res.status(500).json({
            message: "Terjadi kesalahan pada autentikasi.",
            error: error.message
        });
    }
};

module.exports = authMiddleware;
