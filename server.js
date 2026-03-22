// server.js — local dev server
// Serves static files from my-site/ and routes /api/* to api/ handlers
// Run: node server.js
// Reads: .env in the same directory

require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON bodies for API routes
app.use(express.json());

// Route /api/chat to the handler in api/chat.js
app.post('/api/chat', require('./api/chat'));

// Route /api/generate-proposal to the proposal handler
app.post('/api/generate-proposal', require('./api/generate-proposal'));

// Serve all static files (index.html, styles.css, etc.) from this directory
app.use(express.static(path.join(__dirname)));

// Fallback: serve index.html for any unmatched route
app.get('/{*splat}', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n  Server running at http://localhost:${PORT}`);
  console.log(`  API key loaded: ${process.env.OPENROUTER_API_KEY ? 'yes' : 'NO — add OPENROUTER_API_KEY to .env'}\n`);
});
