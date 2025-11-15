require('dotenv').config();
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/status', (req, res) => {
  res.json({
    status: "ok",
    dbConnected: true,
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Servidor con .env en http://localhost:${PORT}`);
});

