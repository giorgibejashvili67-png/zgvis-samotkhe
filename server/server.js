const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, '../public')));

// Routes
const reservationsRouter = require('./routes/reservations');
const menuRouter = require('./routes/menu');

app.use('/api/reservations', reservationsRouter);
app.use('/api/menu', menuRouter);

// Fallback
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`სერვერი გაეშვა: http://localhost:${PORT}`);
});