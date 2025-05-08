const express = require("express");
const router = express.Router();
const db = require("../db");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

router.get("/", (req, res) => {
  db.all(
    "SELECT * FROM waste_items ORDER BY timestamp DESC",
    [],
    (err, rows) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({ error: "Failed to fetch waste items" });
      }

      const updatedRows = rows.map((row) => {
        const filename = path.basename(row.image_path); // get just the filename
        return {
          ...row,
          image_url: `${req.protocol}://${req.get("host")}/uploads/${filename}`,
        };
      });

      return res.status(200).json(updatedRows);
    }
  );
});

module.exports = router;
