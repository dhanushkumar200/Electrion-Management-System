const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Hardcoded admin credentials as requested
const ADMIN_USERNAME = 'shankar007';
const ADMIN_PASSWORD = '1234';

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    // Return a JWT token
    const token = jwt.sign({ username }, process.env.JWT_SECRET || 'supersecretkey_shankar007', {
      expiresIn: '1d'
    });
    return res.json({ success: true, token, message: "Login successful" });
  }

  return res.status(401).json({ success: false, message: "Invalid username or password" });
});

module.exports = router;
