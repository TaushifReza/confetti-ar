const express = require('express');
const https = require('https');
const fs = require('fs');
const path = require('path');

const app = express();

// Load SSL certificate and key
const httpsOptions = {
    key: fs.readFileSync('server.key'),
    cert: fs.readFileSync('server.cert')
};

// Serve static files (including index.html)
app.use(express.static(__dirname));

app.use(express.static(path.join(__dirname,
    '../html'
)));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../html/index.html'));
});

// app.get("/model", (req, res) => {
//     const modelPath = path.join(__dirname, "models", "danceCompressed.glb")
//     res.sendFile(modelPath);
// })

// Create HTTPS server
https.createServer(httpsOptions, app).listen(4433, '0.0.0.0', () => {
    console.log('HTTPS Server running at https://localhost:4433');
});
