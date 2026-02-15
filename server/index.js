// Initialize basic Express server
const express = require('express');
const app = express();
const bodyParser = require('body-parser');

// Middleware
app.use(bodyParser.json());

// Login endpoint
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'jatin' && password === 'test') {
    res.status(200).send({ message: 'Login successful' });
  } else {
    res.status(401).send({ message: 'Invalid credentials' });
  }
});

// /openclaw endpoint
app.post('/openclaw', (req, res) => {
  const { prompt } = req.body;
  // Mocking OpenClaw Gateway integration
  res.status(200).send({ response: `OpenClaw received: ${prompt}` });
});

// Start server
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});