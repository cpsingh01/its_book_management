require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

/* ---------- MONGODB CONNECTION ---------- */
mongoose.set('strictQuery', false);
mongoose.Promise = global.Promise;

if (!process.env.MONGO_URI) throw new Error('MONGO_URI is not defined in .env');

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('DB connection error:', err.message);
    process.exit(1);
  });

/* ---------- GLOBAL MIDDLEWARE ---------- */
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(__dirname));

/* ---------- ROUTES ---------- */
app.use('/api', require('./routes/bookRoutes'));

/* ---------- 404 HANDLER ---------- */
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

/* ---------- ERROR HANDLER ---------- */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({ error: err.message });
});

/* ---------- START SERVER ---------- */
const PORT = process.env.PORT || 4004;
app.listen(PORT, () => console.log(`Server running → http://localhost:${PORT}`));
