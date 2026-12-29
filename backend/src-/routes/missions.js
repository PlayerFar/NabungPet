
const express = require("express");
const router = express.Router();
const { createClient } = require("@supabase/supabase-js");
const authMiddleware = require("../middleware/authMiddleware");

// Hubungkan request ke Supabase menggunakan token pengguna
const getUserSupabase = (token) => {
    return createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_KEY,
        {
            global: {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        }
    );
};

// Format periode menggunakan waktu Indonesia
const getPeriodKey = (category) => {
    const now = new Date();

    const date = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Jakarta",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(now);

    if (category === "daily") {
        return date;
    }

    if (category === "weekly") {
        const localDate = new Date(`${date}T00:00:00+07:00`);
        const day = (localDate.getUTCDay() + 6) % 7;

        localDate.setUTCDate(localDate.getUTCDate() - day + 3);

        const firstThursday = new Date(
            Date.UTC(localDate.getUTCFullYear(), 0, 4)
        );

        const firstDay = (firstThursday.getUTCDay() + 6) % 7;

        firstThursday.setUTCDate(
            firstThursday.getUTCDate() - firstDay + 3
        );

        const week = 1 + Math.round(
            (localDate - firstThursday) / (7 * 24 * 60 * 60 * 1000)
        );

        return `${localDate.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
    }

    return "lifetime";
};

// Inisialisasi misi pengguna
router.post("/initialize", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);

        const { data, error } = await supabase.rpc(
            "initialize_user_missions"
        );

        if (error) throw error;

        res.json(data);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Ambil semua misi aktif
router.get("/", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);

        const { data, error } = await supabase
            .from("missions")
            .select("*")
            .eq("is_active", true)
            .order("category");

        if (error) throw error;

        res.json(data);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Ambil progres misi pengguna
router.get("/progress", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);

        const { data, error } = await supabase
            .from("user_missions")
            .select(`
                *,
                missions (
                    title,
                    description,
                    category,
                    requirement_type,
                    target_count,
                    exp_reward
                )
            `)
            .eq("user_id", req.user.id);

        if (error) throw error;

        res.json(data);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
