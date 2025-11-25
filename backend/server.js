const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

// Routes
app.use('/api/articles', require('./routes/articleRoutes'));
app.use('/api/workflows', require('./routes/workflowRoutes'));
app.use('/api/metrics', require('./routes/metricsRoutes')); // Metrics route

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
