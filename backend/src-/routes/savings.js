
const express = require("express");
const router = express.Router();
const { createClient } = require("@supabase/supabase-js");
const authMiddleware = require("../middleware/authMiddleware");

// hubungkan request ke supabase memakai token pengguna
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

// ambil semua tabungan milik pengguna
router.get("/", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);

        const { data, error } = await supabase
            .from("savings")
            .select("*");

        if (error) throw error;

        res.json(data);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// tambahkan target tabungan baru
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { name, target_amount } = req.body;

        // Cek apakah data sudah lengkap
        if (!name || !Number.isSafeInteger(target_amount) || target_amount <= 0) {
            return res.status(400).json({
                message: "Nama dan target tabungan harus diisi dengan benar."
            });
        }

        const supabase = getUserSupabase(req.accessToken);

        // simpan target tabungan ke database
        const { data, error } = await supabase
            .from("savings")
           .insert({
               user_id: req.user.id,
               name,
               target_amount,
               amount: 0
            })
            .select()
            .single();

        if (error) throw error;

        res.status(201).json({
            message: "Target tabungan berhasil ditambahkan!",
            data
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


 // perbarui progres tabungan
router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const { amount } = req.body;
        const savingsId = req.params.id;

        // Cek apakah nominal sudah benar
        if (!Number.isSafeInteger(amount) || amount < 0) {
            return res.status(400).json({
                message: "Jumlah tabungan harus berupa angka yang valid."
            });
        }

        const supabase = getUserSupabase(req.accessToken);

        // perbarui jumlah tabungan di database
        const { data, error } = await supabase
            .from("savings")
            .update({ amount })
            .eq("id", savingsId)
            .select()
            .single();

        if (error) throw error;

        res.json({
            message: "Progres tabungan berhasil diperbarui!",
            data
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


 // hapus target tabungan
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const savingsId = req.params.id;

        const supabase = getUserSupabase(req.accessToken);

        // Hapus data tabungan dari database
        const { data, error } = await supabase
            .from("savings")
            .delete()
            .eq("id", savingsId)
            .select()
            .single();

        if (error) throw error;

        res.json({
            message: "Target tabungan berhasil dihapus!",
            data
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Tambahkan uang sekaligus catat riwayat transaksi
router.post("/:id/transactions", authMiddleware, async (req, res) => {
    try {
        const savingsId = req.params.id;
        const { amount } = req.body;

        // Validasi nominal
        if (!Number.isSafeInteger(amount) || amount <= 0) {
            return res.status(400).json({
                message: "Nominal harus berupa angka lebih dari 0."
            });
        }

        const supabase = getUserSupabase(req.accessToken);

        // Simpan transaksi tabungan
        const { data, error } = await supabase.rpc(
            "add_savings_transaction",
            {
                p_savings_id: savingsId,
                p_amount: amount
            }
        );

        if (error) throw error;

        // Perbarui progress misi
        const { data: missionResult, error: missionError } =
            await supabase.rpc("increment_saving_missions");

        // Kirim respons
        res.status(201).json({
            ...data,
            mission_progress: missionError ? null : missionResult,
            mission_warning: missionError
                ? missionError.message
                : null
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Ambil riwayat transaksi tabungan
router.get("/:id/transactions", authMiddleware, async (req, res) => {
    try {
        const savingsId = req.params.id;

        const supabase = getUserSupabase(req.accessToken);

        // Ambil semua riwayat transaksi
        const { data, error } = await supabase
            .from("savings_transactions")
            .select("*")
            .eq("savings_id", savingsId)
            .order("created_at", { ascending: false });

        if (error) throw error;

        res.json(data);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


module.exports = router;