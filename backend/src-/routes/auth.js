
const express = require("express");
const router = express.Router();
const supabase = require("../supabase");

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { email, password, username } = req.body;

    if (!email || !password || !username) {
      return res.status(400).json({
        message: "Email, password, dan username wajib diisi."
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password minimal 8 karakter."
      });
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password
    });

    if (error) throw error;

    return res.status(201).json({
      message: "Registrasi berhasil. Silakan verifikasi email jika diminta.",
      user: data.user,
      session: data.session
    });

  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email dan password wajib diisi."
      });
    }

    const { data, error } = await supabase.auth.signInWithPassword({
  email,
  password,
  options: {
    emailRedirectTo: "http://localhost:5173/"
  }
});

    if (error) throw error;

    return res.status(200).json({
      message: "Login berhasil!",
      user: data.user,
      session: data.session
    });

  } catch (error) {
    return res.status(401).json({
      message: error.message
    });
  }
});

module.exports = router;
