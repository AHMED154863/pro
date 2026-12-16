const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const path = require('node:path');

const profileRoutes = require('./modules/profile/routes');
const projectRoutes = require('./modules/projects/routes');
const skillRoutes = require('./modules/skills/routes');
const experienceRoutes = require('./modules/experiences/routes');
const educationRoutes = require('./modules/education/routes');
const certificationRoutes = require('./modules/certifications/routes');
const messageRoutes = require('./modules/messages/routes');
const adminRoutes = require('./modules/admin/routes');
const { ensureContentSeeded } = require('./seed/content');

const app = express();
const uploadDirectory = path.join(__dirname, 'uploads');

let databaseConnection = null;

function ensureDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return Promise.resolve();
  }
  if (!databaseConnection) {
    databaseConnection = mongoose
      .connect(uri)
      .then(() =>
        // Keep the hosted content in step with seed/content.js. A failure here
        // must not take the public API down, so it is logged and skipped.
        ensureContentSeeded().catch((error) => {
          console.error('Portfolio content seed failed:', error.message);
        }),
      )
      .catch((error) => {
        databaseConnection = null;
        throw error;
      });
  }
  return databaseConnection;
}

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || 'http://localhost:4200',
}));
app.use(express.json());
app.use(async (req, res, next) => {
  try {
    await ensureDatabase();
    next();
  } catch (error) {
    next(error);
  }
});
app.use('/uploads', express.static(uploadDirectory));

app.use('/api/v1/profile', profileRoutes);
app.use('/api/v1/projects', projectRoutes);
app.use('/api/v1/skills', skillRoutes);
app.use('/api/v1/experiences', experienceRoutes);
app.use('/api/v1/education', educationRoutes);
app.use('/api/v1/certifications', certificationRoutes);
app.use('/api/v1/messages', messageRoutes);
app.use('/api/v1/admin', adminRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

module.exports = app;
