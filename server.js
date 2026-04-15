require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const productsRouter = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors({ origin: '*' })); // Allow other devs to consume

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // 100 requests per IP
});
app.use(limiter);

// Body parsing
app.use(express.json());

// Routes
app.use('/api/produits', productsRouter);

// Health check
app.get('/health', (req, res) => res.status(200).json({ status: 'OK', message: 'API Produit opérationnelle' }));

// 404 handler
app.use('*', (req, res) => res.status(404).json({ error: 'Route non trouvée' }));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Erreur serveur' });
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`Endpoints: /api/produits (GET, POST, PUT, DELETE)`);
});

module.exports = app;

