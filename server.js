console.log("Server.js іске қосылды");

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const nodemailer = require("nodemailer");

const { sequelize, Klient, Bron } = require("./models");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Public папканы қосу
app.use(express.static("public"));

// Uploads folder ensure
if (!fs.existsSync("./public/uploads")) {
  fs.mkdirSync("./public/uploads", { recursive: true });
}

// Gmail mailer
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "azizaaminzhanova@gmail.com",
    pass: "tszz dqpv arbv gwjs" // Мында 16 таңбалы пароль қоясың!
  }
});

// File upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./public/uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// ---------- ROUTES ----------

// 1) Брондау қабылдау
app.post("/bron", upload.single("file"), async (req, res) => {
  try {
    const filePath = req.file ? "/uploads/" + req.file.filename : null;

    const klient = await Klient.create({
      aty: req.body.aty,
      telefon: req.body.telefon,
      email: req.body.email,
    });

    const bron = await Bron.create({
      qyzmet: req.body.qyzmet,
      sana: req.body.sana,
      suraq: req.body.suraq,
      fayl: filePath,
      status: "жаңа",
      klientId: klient.id,
    });


    // ---------- EMAIL SEND ----------
    console.log("EMAIL жіберу басталды...");

    await transporter.sendMail({
      from: '"AMAN Project" <azizaaminzhanova@gmail.com>',
      to: "azizaaminzhanova@gmail.com",
      subject: "Жаңа брондау түсті!",
      html: `
        <h2>Жаңа брондау!</h2>
        <p><b>Аты:</b> ${req.body.aty}</p>
        <p><b>Телефон:</b> ${req.body.telefon}</p>
        <p><b>Email:</b> ${req.body.email}</p>
        <p><b>Күні:</b> ${req.body.sana}</p>
        <p><b>Қызмет:</b> ${req.body.qyzmet}</p>
        <p><b>Сұрақ:</b> ${req.body.suraq}</p>
        ${filePath ? `<p><b>Файл:</b> <a href="http://localhost:3000${filePath}">Көру</a></p>` : ""}
      `,
    });

    res.json({ success: true, bron });
  } catch (e) {
    console.log(e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// 2) Барлық брон тізімі
app.get("/bron", async (req, res) => {
  try {
    const list = await Bron.findAll({
      include: Klient,
      order: [["id", "DESC"]],
    });
    res.json(list);
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

// Start server
sequelize
  .sync()
  .then(() => {
    app.listen(3000, "0.0.0.0", () => {
  console.log("Server started on all networks");
});

  })
  .catch((err) => console.log("DB ERROR:", err));
