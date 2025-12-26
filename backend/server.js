const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();

// Helper to keep our frontend from getting blocked by security
app.use(cors());

// Translates incoming web data so we can read it easily
app.use(express.json());

const dataPath = path.join(__dirname, 'data', 'data.json');

// Stops that "Cannot GET /" error and gives us a simple link to check
app.get('/', (req, res) => {
    res.send('Backend is alive! Check data: <a href="/api/report">/api/report</a>');
});

// Sends current scores to the report page when it loads
app.get('/api/report', (req, res) => {
    fs.readFile(dataPath, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: "File missing" });
        res.json(JSON.parse(data));
    });
});

// Handles updates and does the math for the overall average
app.post('/api/report', (req, res) => {
    const data = req.body;

    // Grab the 4 main skills to calculate the new mean
    const s = data.skills;
    const scores = [s.Personality, s.Fluency, s.Vocabulary, s.Grammar];
    const sum = scores.reduce((a, b) => a + b, 0);

    // Fixes the overall score so the Shield color stays accurate
    data.overallScore = parseFloat((sum / scores.length).toFixed(1));

    // Saves the new values permanently to our JSON file
    fs.writeFile(dataPath, JSON.stringify(data, null, 2), (err) => {
        if (err) return res.status(500).json({ error: "Save failed" });
        res.json({ message: "Updated! Average recalculated.", data: data });
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});