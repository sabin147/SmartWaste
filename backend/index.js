const express = require('express');
const cors = require('cors');
const db = require('./database/bd'); // import database
const path = require('path');
const uploadRoutes = require('./routes/uploadRoutes');
const classifyRoutes = require('./routes/classifyRoutes');
const multer = require('multer');

const app = express();
const port = 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Static files (optional)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Test route
app.get('/', (req, res) => {
    res.send(`
        <h1>SmartWaste API</h1>
        <p>Endpoints:</p>
        <ul>
            <li>POST /api/upload</li>
            <li>POST /api/classify</li>
        </ul>
    `);
});

// Routes
app.use('/api/upload', uploadRoutes);
app.use('/api/classify', classifyRoutes);

// Error handling
app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: err.message || 'Server error' });
});

// Add this middleware before routes
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
});



app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});