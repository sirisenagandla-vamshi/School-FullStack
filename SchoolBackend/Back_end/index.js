import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import pg from "pg";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());


const pool = new pg.Pool({
  host: "localhost",
  port: 5432,
  database: "schooldb",
  user: "postgres",
  password: "1234"            
});


pool.connect().then(c => c.release()).catch(err => {
  console.error("DB connection error:", err.message);
});

const IMAGES_DIR = path.join(__dirname, "schoolimages");
if (!fs.existsSync(IMAGES_DIR)) fs.mkdirSync(IMAGES_DIR, { recursive: true });

app.use("/images", express.static(IMAGES_DIR));


const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, IMAGES_DIR),
  filename: (req, file, cb) => {
    const safe = file.originalname.replace(/\s+/g, "_");
    cb(null, Date.now() + "-" + safe);
  }
});
const upload = multer({ storage });


app.post("/api/schools", upload.single("image"), async (req, res) => {
  try {
    const { name, address, city, state, contact, email_id } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!name) return res.status(400).json({ error: "name is required" });

    const q = `
      INSERT INTO schools (name, address, city, state, contact, image, email_id)
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *;
    `;
    const params = [
      name,
      address || null,
      city || null,
      state || null,
      contact ? Number(contact) : null,   
      image,
      email_id || null
    ];

    const result = await pool.query(q, params);
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Insert error:", err);
    res.status(500).json({ error: "Server error" });
  }
});


app.get("/api/schools", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM schools ORDER BY id ASC;");
    res.json(rows);
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
