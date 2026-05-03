const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const morgan = require('morgan');

dotenv.config();

const app = express();

// ===================================================
// 🌐 MIDDLEWARE
// ===================================================
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true,
}));

app.use(express.json());
app.use(morgan('dev'));


// ===================================================
// 🩺 HEALTH CHECK (FOR RAILWAY)
// ===================================================
app.get('/', (req, res) => {
  res.send('🚀 API is running...');
});


// ===================================================
// 📌 ROUTES
// ===================================================

// Auth Routes
app.use('/api/auth', require('./routes/authRoutes'));

// Project Routes (includes nested tasks)
app.use('/api/projects', require('./routes/projectRoutes'));

// Global Task Routes (dashboard + update/delete)
app.use('/api/tasks', require('./routes/taskGlobalRoutes'));

// Users Routes
app.use('/api/users', require('./routes/userRoutes'));


// ===================================================
// ⚠️ ERROR HANDLER
// ===================================================
app.use((err, req, res, next) => {
  console.error('❌ ERROR:', err.stack);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Something went wrong!',
  });
});


// ===================================================
// 🗄 DATABASE CONNECTION (FIXED)
// ===================================================
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
  });