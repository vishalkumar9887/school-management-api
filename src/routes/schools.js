const express = require("express");
const pool = require("../db.js");
const { z } = require("zod");
const { haversineDistanceKm } = require("../utils/haversine.js");

const router = express.Router();

// Schema for adding a school
const interSchema = z.object({
  name: z.string().trim().min(1, "name is required").max(255),
  address: z.string().trim().min(1, "address is required").max(500),
  latitude: z.number().gte(-90).lte(90),
  longitude: z.number().gte(-180).lte(180),
});

// Add School
router.post("/addschool", async (req, res) => {
  try {
    const parsed = interSchema.parse({
      name: req.body?.name,
      address: req.body?.address,
      latitude: typeof req.body?.latitude === "string" ? Number(req.body.latitude) : req.body?.latitude,
      longitude: typeof req.body?.longitude === "string" ? Number(req.body.longitude) : req.body?.longitude,
    });

    const { name, address, latitude, longitude } = parsed;

    const [result] = await pool.execute(
      "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)",
      [name, address, latitude, longitude]
    );

    const [rows] = await pool.execute("SELECT * FROM schools WHERE id = ?", [result.insertId]);

    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    if (err instanceof z.ZodError) return res.status(400).json({ success: false, error: err.flatten() });
    console.error(err);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
});

// Schema for listing schools
const listSchema = z.object({
  lat: z.coerce.number().gte(-90).lte(90),
  lng: z.coerce.number().gte(-180).lte(180),
});

// List Schools
// List Schools
router.get("/listSchools", async (req, res) => {
  try {
    // Parse and coerce lat/lng
    const { lat, lng } = listSchema.parse({
      lat: req.query.lat,
      lng: req.query.lng,
    });

    // Fetch all schools
    const [rows] = await pool.query(
      "SELECT id, name, address, latitude, longitude, created_at, updated_at FROM schools"
    );

    // Calculate distance from query point
    const withDistance = rows
      .map((s) => ({
        ...s,
        distance_km: Number(haversineDistanceKm(lat, lng, s.latitude, s.longitude).toFixed(3)),
      }))
      .sort((a, b) => a.distance_km - b.distance_km);

    res.json({ success: true, count: withDistance.length, data: withDistance });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: err.flatten(),
        message: "Invalid or missing lat/lng query parameters",
      });
    }
    console.error(err);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
});
// Update school
router.put("/updateSchool/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, address, latitude, longitude } = req.body;
    const [result] = await pool.execute(
      "UPDATE schools SET name=?, address=?, latitude=?, longitude=? WHERE id=?",
      [name, address, latitude, longitude, id]
    );
    res.json({ success: true, message: "School updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
});

// Delete school
router.delete("/deleteSchool/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute("DELETE FROM schools WHERE id=?", [id]);
    res.json({ success: true, message: "School deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
});



module.exports = router;

