const express = require('express');
const path = require('path');
const app = express();

// Use the port provided by the cloud host (Render/Glitch) or 3000 locally
const PORT = process.env.PORT || 3000;

// Serve static files (HTML, CSS, Images, Manifest)
app.use(express.static(path.join(__dirname, '/')));

// Route for the Landing Page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Routes for the game modes (You need to create these HTML files later)
app.get('/musictext.html', (req, res) => {
    // If you haven't created this file yet, it will redirect back to home
    // Once you create musictext.html, remove the redirect line and uncomment the sendFile
    res.sendFile(path.join(__dirname, 'musictext.html')); 
});

app.get('/musiccall.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'musiccall.html'));
});

app.get('/musicgame.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'musicgame.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});