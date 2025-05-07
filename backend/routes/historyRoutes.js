const express = require("express");
const axios = require("axios");
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const db = require("../db");
const fs = require('fs');
const path = require('path');
const multer = require('multer');

router.get('/', (req, res) => {
    db.all('SELECT * FROM waste_items ORDER BY timestamp DESC', [], (err, rows) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Failed to fetch waste items' });
        }
        return res.status(200).json(rows);
    });
});

module.exports = router;