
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

// Ambil semua pengeluaran pengguna
router.get("/", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);

        const { data, error } = await supabase
            .from("expenses")
            .select("*")
            .order("expense_date", { ascending: false });

        if (error) throw error;

        res.json(data);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Tambahkan pengeluaran baru
router.post("/", authMiddleware, async (req, res) => {
    try {
        const {
            amount,
            category,
            description,
            expense_date
        } = req.body;

        // Validasi data
        if (
            !Number.isSafeInteger(amount) ||
            amount <= 0 ||
            typeof category !== "string" ||
            !category.trim()
        ) {
            return res.status(400).json({
                message: "Nominal dan kategori pengeluaran harus diisi dengan benar."
            });
        }

        const supabase = getUserSupabase(req.accessToken);

        // Simpan pengeluaran
        const { data, error } = await supabase
            .from("expenses")
            .insert({
                user_id: req.user.id,
                amount,
                category: category.trim(),
                description,
                expense_date: expense_date || undefined
            })
            .select()
            .single();

        if (error) throw error;

        // Update progress misi
        const { data: missionResult, error: missionError } =
            await supabase.rpc("increment_expense_missions");

        res.status(201).json({
            message: "Pengeluaran berhasil dicatat!",
            data,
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

// Hitung total pengeluaran pengguna
router.get("/summary", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);

        const { data, error } = await supabase
            .from("expenses")
            .select("amount");

        if (error) throw error;

        const total = data.reduce(
            (sum, expense) => sum + Number(expense.amount),
            0
        );

        res.json({
            total_expenses: total,
            total_transactions: data.length
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Perbarui pengeluaran
router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const { amount, category, description, expense_date } = req.body;

        const updates = {};

        if (amount !== undefined) {
            if (!Number.isSafeInteger(amount) || amount <= 0) {
                return res.status(400).json({
                    message: "Nominal harus berupa angka lebih dari 0."
                });
            }
            updates.amount = amount;
        }

        if (category !== undefined) {
            if (typeof category !== "string" || !category.trim()) {
                return res.status(400).json({
                    message: "Kategori tidak valid."
                });
            }
            updates.category = category.trim();
        }

        if (description !== undefined) {
            updates.description = description;
        }

        if (expense_date !== undefined) {
            updates.expense_date = expense_date;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "Tidak ada data yang diperbarui."
            });
        }

        const supabase = getUserSupabase(req.accessToken);

        const { data, error } = await supabase
            .from("expenses")
            .update(updates)
            .eq("id", req.params.id)
            .select()
            .single();

        if (error) throw error;

        res.json({
            message: "Pengeluaran berhasil diperbarui!",
            data
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Hapus pengeluaran
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);

        const { data, error } = await supabase
            .from("expenses")
            .delete()
            .eq("id", req.params.id)
            .select()
            .single();

        if (error) throw error;

        res.json({
            message: "Pengeluaran berhasil dihapus!",
            data
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
