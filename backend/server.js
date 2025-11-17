const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const menuData = require('./data/menu.json');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
// Get all menu items
app.get('/api/menu', (req, res) => {
  try {
    res.json({
      success: true,
      data: menuData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch menu data',
      error: error.message
    });
  }
});

// Get menu items by category
app.get('/api/menu/:category', (req, res) => {
  try {
    const { category } = req.params;
    const validCategories = ['iceCreams', 'cakes', 'drinks', 'toppings'];

    if (!validCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category'
      });
    }

    res.json({
      success: true,
      data: menuData[category]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch category data',
      error: error.message
    });
  }
});

// Search menu items
app.get('/api/search', (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }

    const searchTerm = q.toLowerCase();
    const results = [];

    // Search in all categories
    Object.keys(menuData).forEach(category => {
      const items = menuData[category].filter(item =>
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
      );
      results.push(...items);
    });

    res.json({
      success: true,
      data: results,
      count: results.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Search failed',
      error: error.message
    });
  }
});

// Submit order
app.post('/api/orders', (req, res) => {
  try {
    const { items, totalAmount, customerInfo } = req.body;

    // Validate order data
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one item'
      });
    }

    if (!totalAmount || totalAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid total amount'
      });
    }

    // Generate order ID
    const orderId = `BR${Date.now()}`;
    const orderTime = new Date().toISOString();

    // Create order object
    const order = {
      orderId,
      items,
      totalAmount,
      customerInfo: customerInfo || {},
      status: 'confirmed',
      orderTime
    };

    // In a real application, save to database
    console.log('New Order:', order);

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to process order',
      error: error.message
    });
  }
});

// Get order by ID
app.get('/api/orders/:orderId', (req, res) => {
  try {
    const { orderId } = req.params;

    // In a real application, fetch from database
    res.json({
      success: true,
      message: 'Order retrieval endpoint',
      orderId
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order',
      error: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Baskin Robbins API is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🍦 Baskin Robbins API Server is running on port ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
  console.log(`✅ CORS enabled`);
  console.log(`📊 Menu items loaded: ${Object.values(menuData).flat().length} items`);
});

module.exports = app;
