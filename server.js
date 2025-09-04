const express = require('express');
const axios = require('axios');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for your frontend
app.use(cors());
app.use(express.json());

// Proxy endpoint for Google Places API
app.get('/api/places/search', async (req, res) => {
  try {
    const { query, type } = req.query;
    const apiKey = process.env.REACT_APP_GOOGLE_SEARCH_API_KEY;
    
    if (!apiKey) {
      throw new Error('Google Places API key is not configured');
    }
    
    const response = await axios.get(
      https://maps.googleapis.com/maps/api/place/textsearch/json,
      {
        params: {
          query,
          type,
          key: apiKey
        }
      }
    );
    
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching from Google Places API:', error.message);
    res.status(500).json({ 
      error: 'Failed to fetch data from Google Places API',
      details: error.message 
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start the server
app.listen(PORT, () => {
  console.log(Server running on port ${PORT});
  console.log('Environment:', process.env.NODE_ENV);
  console.log('API Key configured:', !!process.env.REACT_APP_GOOGLE_SEARCH_API_KEY);
});