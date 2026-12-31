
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

// Ambil progres misi berdasarkan periode aktif
router.get("/progress", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);

        // Inisialisasi misi pengguna
        const { error: initError } = await supabase.rpc(
            "initialize_user_missions"
        );

        if (initError) throw initError;

        // Ambil tanggal Indonesia
        const date = new Intl.DateTimeFormat("en-CA", {
            timeZone: "Asia/Jakarta",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).format(new Date());

        // Hitung periode mingguan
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

        const weeklyKey =
            `${localDate.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;

        // Ambil progres periode aktif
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
            .eq("user_id", req.user.id)
            .or(`period_key.eq.${date},period_key.eq.${weeklyKey},period_key.eq.lifetime`);

        if (error) throw error;

        res.json(data);

    } catch (error) {
        console.error("Get mission progress error:", error);

        res.status(500).json({
            message: error.message
        });
    }
});



router.post("/answers", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);
        const { user_mission_id, answer } = req.body;

        // Validasi input
        if (!user_mission_id || !answer || !answer.trim()) {
            return res.status(400).json({
                message: "ID misi dan catatan wajib diisi."
            });
        }

        if (answer.trim().length > 5000) {
            return res.status(400).json({
                message: "Catatan maksimal 5000 karakter."
            });
        }

        // Simpan jawaban, selesaikan misi, dan berikan EXP
        const { data, error } = await supabase.rpc(
            "submit_daily_mission_answer",
            {
                p_user_mission_id: user_mission_id,
                p_answer: answer.trim()
            }
        );

        if (error) throw error;

        res.status(200).json(data);

    } catch (error) {
        console.error("Submit mission answer error:", error);

        res.status(500).json({
            message: error.message
        });
    }
});



// Ambil semua catatan misi milik user
router.get("/answers", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);

        const { data, error } = await supabase
            .from("mission_answers")
            .select("*")
            .eq("user_id", req.user.id)
            .order("submitted_at", { ascending: false });

        if (error) throw error;

        res.json(data);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Klaim reward misi
router.post("/claim", authMiddleware, async (req, res) => {
    try {
        const { user_mission_id } = req.body;

        if (!user_mission_id) {
            return res.status(400).json({
                message: "ID progres misi wajib diisi."
            });
        }

        const supabase = getUserSupabase(req.accessToken);

        const { data, error } = await supabase.rpc(
            "claim_mission_reward",
            {
                p_user_mission_id: user_mission_id
            }
        );

        if (error) throw error;

        res.json({
            message: "Reward berhasil diklaim!",
            data
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;
