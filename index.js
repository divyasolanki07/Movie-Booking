const express = require('express');
const ejs = require('ejs');
const session = require('express-session');
const bodyParser = require('body-parser');
const multer = require('multer');
require('dotenv').config();

const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes/authRoutes');
const movieRoutes = require('./routes/movieRoutes/movieRoutes');
const upload = require('./multer/multer');

const app = express();
connectDB();

app.set('view engine', 'ejs');
app.use(express.static('assets'));
app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
  secret: 'movieSecret',
  resave: false,
  saveUninitialized: false
}));

app.use((req, res, next) => {
  res.locals.user = req.session.user;

  // simple flash helper
  req.flash = (type, message) => {
    req.session.flash = { type, message };
  };

  res.locals.flash = req.session.flash;
  delete req.session.flash;
  next();
});

app.use('/', authRoutes);
app.use('/', movieRoutes);
app.use('/admin', require('./routes/adminRoutes/adminRoutes'));

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Either stop the process using it or start the app on another port (e.g. set PORT=4000).`);
    process.exit(1);
  }
  console.error(err);
});

// Global handlers to log unexpected errors without crashing silently
process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
});
process.on('unhandledRejection', (reason, p) => {
  console.error('Unhandled Rejection at:', p, 'reason:', reason);
});