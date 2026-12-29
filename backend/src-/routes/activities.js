
const express = require("express");
const router = express.Router();
const { createClient } = require("@supabase/supabase-js");
const authMiddleware = require("../middleware/authMiddleware");

// hubungkan request ke supabase menggunakan token pengguna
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

// ambil seluruh aktivitas keuangan pengguna
router.get("/", authMiddleware, async (req, res) => {
    try {
        const supabase = getUserSupabase(req.accessToken);

        // ambil riwayat menabung
        const { data: savings, error: savingsError } = await supabase
            .from("savings_transactions")
            .select("*");

        if (savingsError) throw savingsError;

        // ambil riwayat pengeluaran
        const { data: expenses, error: expensesError } = await supabase
            .from("expenses")
            .select("*");

        if (expensesError) throw expensesError;

        // ubah transaksi tabungan ke format aktivitas
        const savingActivities = savings.map(item => ({
            id: item.id,
            type: "saving",
            title: "Menabung",
            amount: Number(item.amount),
            date: item.created_at
        }));

        // ubah transaksi pengeluaran ke format aktivitas
        const expenseActivities = expenses.map(item => ({
            id: item.id,
            type: "expense",
            title: item.category,
            amount: Number(item.amount),
            description: item.description,
            date: item.expense_date
        }));

        // gabungkan seluruh aktivitas
        const activities = [
            ...savingActivities,
            ...expenseActivities
        ];

        // urutkan berdasarkan tanggal terbaru
        activities.sort((a, b) =>
            new Date(b.date) - new Date(a.date)
        );

        res.json({
            message: "Riwayat aktivitas berhasil diambil!",
            total_activities: activities.length,
            data: activities
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
