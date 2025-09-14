const express = require("express");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();
const fs = require("fs");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json({ limit: "5mb" }));
app.use(express.static(".")); // server index.html

// DB setup
const db = new sqlite3.Database("images.db");
db.run("CREATE TABLE IF NOT EXISTS drawings (id INTEGER PRIMARY KEY, filename TEXT)");

// Upload route
app.post("/upload", (req, res) => {
  const imgData = req.body.image.replace(/^data:image\/png;base64,/, "");
  const filename = `drawing_${Date.now()}.png`;

  fs.writeFileSync(`uploads/${filename}`, imgData, "base64");

  db.run("INSERT INTO drawings (filename) VALUES (?)", [filename]);
  res.send({ success: true, file: filename });
});

app.listen(PORT, () => {
  console.log(`🚀 Server kjører på http://localhost:${PORT}`);
});
