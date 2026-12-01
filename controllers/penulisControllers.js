const db = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const penulis = require("../models/penulis");
const Penulis = db.Penulis;

async function register(req, res) {
  try {
    const { nama, email, password } = req.body;
    if (!nama || !email || !password) {
      return res.status(400).json({ 
        message: "Nama, Email dan password wajib diisi." 
        });
    }

    const existingPenulis = await penulis.findOne
    ({ where: { email } 
    });
    
    if (existingPenulis) {
      return res.status(400).json({ 
        message: "Email sudah terdaftar" 
    });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const penulis = await Penulis.create({
      nama,
      email,
      password: hashedPassword,
    });
    return res.status(201).json({
      message: "Register berhasil",
      data: { id: penulis.id, email: penulis.email },
    });
  } catch (err) {
    console.error("Error register:", err.message);
    return res.status(500).json({ message: "Terjadi kesalahan pada server." });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email dan password wajib diisi." });
    }

    const penulis = await Penulis.findOne({ where: { email } });
    if (!penulis) {
      return res.status(401).json({ message: "Email atau password salah." });
    }

    const validPassword = await bcrypt.compare(password, penulis.password);
    if (!validPassword) {
      return res.status(401).json({ message: "Email atau password salah." });
    }

    const token = jwt.sign(
      { id: penulis.id, email: penulis.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES},
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES || "id"
      }
    );

    return res.status(200).json({
      message: "Login berhasil",
      token,
    });
  } catch (err) {
    console.error("Error login:", err.message);
    return res.status(500).json({ message: "Terjadi kesalahan pada server." });
  }
}

module.exports = { register, login };