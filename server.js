// server.js (CommonJS)
const express = require('express');
const fetch = require('node-fetch');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Serve static files (your HTML/CSS/JS) from project root
app.use(express.static(path.join(__dirname)));

// Proxy endpoint for news (safe: API key kept on server)
app.get('/api/news', async (req, res) => {
    try {
        const query = req.query.q || 'sports';
        const page = req.query.page || 1;
        const pageSize = req.query.pageSize || 9;

        const apiUrl = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&page=${page}&pageSize=${pageSize}&language=en&sortBy=publishedAt&apiKey=${process.env.NEWS_API_KEY}`;

        const response = await fetch(apiUrl);
        const data = await response.json();

        return res.json(data);
    } catch (err) {
        console.error('Error in /api/news:', err);
        return res.status(500).json({ status: 'error', message: 'Failed to fetch news' });
    }
});

app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});
