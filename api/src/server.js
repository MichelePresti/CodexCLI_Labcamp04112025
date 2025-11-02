const express = require('express');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
dotenv.config();

const { login, register } = require('./auth');
const app = express();

app.use(express.json());
app.use(cookieParser());

// health
app.get('/health', (_req, res) => res.json({ ok: true }));

// auth endpoints (intentionally simplistic for labs)
app.post('/login', login);
app.post('/register', register);

const port = process.env.PORT || 3001;
if (require.main === module) {
  app.listen(port, () => {
    console.log(`API listening on http://localhost:${port}`);
  });
}

module.exports = app; // for tests