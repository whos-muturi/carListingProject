require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", async (_req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (error) {
    res.status(500).json({ status: "error", database: "disconnected" });
  }
});

app.get("/api/listings", async (req, res) => {
  try {
    const { purpose, q, minPrice, maxPrice, location } = req.query;
    const where = [];
    const values = [];
    let idx = 1;

    if (purpose && ["sell", "lease", "hire"].includes(purpose)) {
      where.push(`purpose = $${idx++}`);
      values.push(purpose);
    }

    if (location) {
      where.push(`LOWER(location) LIKE LOWER($${idx++})`);
      values.push(`%${location}%`);
    }

    if (q) {
      where.push(
        `(LOWER(make) LIKE LOWER($${idx}) OR LOWER(model) LIKE LOWER($${idx}) OR LOWER(description) LIKE LOWER($${idx}))`
      );
      values.push(`%${q}%`);
      idx += 1;
    }

    if (minPrice && !Number.isNaN(Number(minPrice))) {
      where.push(`price >= $${idx++}`);
      values.push(Number(minPrice));
    }

    if (maxPrice && !Number.isNaN(Number(maxPrice))) {
      where.push(`price <= $${idx++}`);
      values.push(Number(maxPrice));
    }

    const sql = `
      SELECT id, title, make, model, year, purpose, price, currency, mileage, location, image_url, description, created_at
      FROM listings
      ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
      ORDER BY created_at DESC
    `;

    const { rows } = await db.query(sql, values);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch listings" });
  }
});

app.post("/api/listings", async (req, res) => {
  try {
    const {
      title,
      make,
      model,
      year,
      purpose,
      price,
      currency = "USD",
      mileage,
      location,
      imageUrl,
      description
    } = req.body;

    if (!title || !make || !model || !year || !purpose || !price || !location) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (!["sell", "lease", "hire"].includes(purpose)) {
      return res.status(400).json({ message: "Invalid purpose" });
    }

    const sql = `
      INSERT INTO listings (
        title, make, model, year, purpose, price, currency, mileage, location, image_url, description
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      RETURNING id, title, make, model, year, purpose, price, currency, mileage, location, image_url, description, created_at
    `;

    const values = [
      title.trim(),
      make.trim(),
      model.trim(),
      Number(year),
      purpose,
      Number(price),
      currency,
      mileage ? Number(mileage) : null,
      location.trim(),
      imageUrl ? imageUrl.trim() : null,
      description ? description.trim() : null
    ];

    const { rows } = await db.query(sql, values);
    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to create listing" });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
