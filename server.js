const path = require('path');
const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend
app.use(express.static(path.join(__dirname, 'public')));

// Proxy search endpoint
app.get('/api/search', async (req, res) => {
  const apiToken = process.env.OLX_API_TOKEN;
  if (!apiToken) {
    return res.status(500).json({ error: 'Server not configured. Set OLX_API_TOKEN in .env' });
  }

  const apiBaseUrl = process.env.OLX_API_URL || 'https://api.olx.ba';
  const searchPath = process.env.OLX_API_SEARCH_PATH || '/listings';

  try {
    const url = new URL(searchPath, apiBaseUrl);

    // Pass through all query params from client
    for (const [key, value] of Object.entries(req.query)) {
      if (Array.isArray(value)) {
        value.forEach((v) => url.searchParams.append(key, v));
      } else if (value !== undefined && value !== null && value !== '') {
        url.searchParams.append(key, value);
      }
    }

    const upstreamResponse = await axios.get(url.toString(), {
      headers: {
        Authorization: `Bearer ${apiToken}`,
        Accept: 'application/json'
      },
      timeout: 15000
    });

    res.status(upstreamResponse.status).json(upstreamResponse.data);
  } catch (error) {
    const statusCode = error.response?.status || 500;
    const message = error.response?.data || { error: error.message };
    res.status(statusCode).json(message);
  }
});

// Fallback to SPA index
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});