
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

// GET semua materi Learning
router.get("/", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);

        const { data, error } = await supabase
            .from("learning_materials")
            .select("id, title, description, category, difficulty, created_at")
            .eq("is_active", true)
            .order("created_at", { ascending: false });

        if (error) throw error;

        return res.status(200).json({
            success: true,
            data
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// GET detail materi Learning
router.get("/:id", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);
        const { id } = req.params;

        const { data, error } = await supabase
            .from("learning_materials")
            .select("*")
            .eq("id", id)
            .eq("is_active", true)
            .single();

        if (error) throw error;

        return res.status(200).json({
            success: true,
            data
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// POST menyelesaikan materi Learning
router.post("/:id/complete", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);
        const materialId = req.params.id;
        const userId = req.user.id;

        // Pastikan materi tersedia
        const { data: material, error: materialError } = await supabase
            .from("learning_materials")
            .select("id")
            .eq("id", materialId)
            .eq("is_active", true)
            .single();

        if (materialError || !material) {
            return res.status(404).json({
                success: false,
                message: "Materi tidak ditemukan."
            });
        }

        // Simpan progres belajar
        const { data, error } = await supabase
            .from("learning_progress")
            .insert({
                user_id: userId,
                material_id: materialId
            })
            .select()
            .single();

        if (error) {
            if (error.code === "23505") {
                return res.status(409).json({
                    success: false,
                    message: "Materi ini sudah diselesaikan sebelumnya."
                });
            }

            throw error;
        }

        return res.status(201).json({
            success: true,
            message: "Materi berhasil diselesaikan!",
            data
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
