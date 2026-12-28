const express = require('express');
const cors = require('cors');

const healthRoutes = require('./routes/health');
const annunciRoutes = require('./routes/annunci');
const authRoutes = require('./routes/auth');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/v1/health', healthRoutes);
app.use('/api/v1/annunci', annunciRoutes);
app.use('/api/v1/auth', authRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;