// Import express
const express = require('express');
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send('Hello! Your Express test API is working 🎉');
});

// Another test route (JSON response)
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'This is your test API endpoint',
    time: new Date(),
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
