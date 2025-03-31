const express = require('express');
const fs = require('fs');
const path = require('path'); // Add this line
const upload = require('../multerConfig');
const router = express.Router();

// Enhanced mock classifier
const mockClassify = (filePath) => {
    const types = ['plastic', 'paper', 'metal', 'glass', 'organic'];
    return {
        class: types[Math.floor(Math.random() * types.length)],
        confidence: (0.8 + Math.random() * 0.19).toFixed(2), // 80-99%
        timestamp: new Date().toISOString()
    };
};

router.post('/', upload.single('image'), async (req, res) => {
    try {
        // Validate file exists
        if (!req.file) {
            console.log('No file received');
            return res.status(400).json({ error: 'No image uploaded' });
        }

        // Verify file was saved
        if (!fs.existsSync(req.file.path)) {
            console.log('File not saved:', req.file.path);
            return res.status(500).json({ error: 'File processing error' });
        }

        // Get file stats
        const stats = fs.statSync(req.file.path);
        console.log('Processing file:', {
            name: req.file.originalname,
            size: stats.size,
            path: req.file.path
        });

        // Get classification
        const result = mockClassify(req.file.path);

        // Success response
        res.json({
            success: true,
            classification: result,
            fileInfo: {
                originalName: req.file.originalname,
                savedPath: req.file.path,
                size: stats.size,
                type: req.file.mimetype
            }
        });

    } catch (error) {
        console.error('Full error:', error);
        res.status(500).json({
            error: 'Processing failed',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

module.exports = router;