const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'retailvoice.json');
const FRONTEND_DIR = path.join(__dirname, '..', 'frontend');

const ALLOWED_KEYS = new Set([
  'rv_store', 'rv_products_v2', 'rv_bills_v2', 'rv_counter_v2', 'rv_kadan'
]);

app.use(express.json({ limit: '10mb' }));

function readDatabase() {
  try {
    if (!fs.existsSync(DATA_FILE)) return {};
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (error) {
    console.error('Could not read database:', error.message);
    return {};
  }
}

function writeDatabase(data) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'RetailVoice AI backend is running' });
});

// Return all app data so the frontend can restore it before startup.
app.get('/api/data', (req, res) => {
  res.json(readDatabase());
});

// Save one app data collection.
app.put('/api/data/:key', (req, res) => {
  const { key } = req.params;
  if (!ALLOWED_KEYS.has(key)) {
    return res.status(400).json({ error: 'Unknown data collection' });
  }
  const database = readDatabase();
  database[key] = req.body;
  writeDatabase(database);
  res.json({ success: true, key });
});

// Serve the frontend from the same server (same-origin API requests).
app.use(express.static(FRONTEND_DIR));
app.get('*', (req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`RetailVoice AI running at http://localhost:${PORT}`);
});
