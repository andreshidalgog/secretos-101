require('dotenv').config();
const express = require('express');
const app = express();

const PORT = 3000;

const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

app.get('/status', (req, res) => {
  res.json({
    status: "ok",
    dbUser: DB_USER,
    apiKey: OPENAI_API_KEY,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor con .env en http://localhost:${PORT}`)
});
