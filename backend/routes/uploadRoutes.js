const express = require('express');
const upload = require('../multerConfig');
const router = express.Router();

// Simple upload endpoint
router.post('/', upload.single('image'), (req, res) => {
    res.json({
        status: 'success',
        file: {
            path: req.file.path,
            size: req.file.size,
            type: req.file.mimetype
        }
    });
});

module.exports = router;