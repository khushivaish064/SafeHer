const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");

const app = express();
app.use(cors());

// folder create
if (!fs.existsSync("recordings")) {
  fs.mkdirSync("recordings");
}

// storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "recordings/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + ".webm");
  }
});

const upload = multer({ storage: storage });

// 🔥 IMPORTANT ROUTE
app.post("/upload-audio", upload.single("audio"), (req, res) => {
  console.log("Audio received:", req.file);   // 👈 debug
  res.json({ message: "Audio saved", file: req.file.filename });
});

// start server
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
