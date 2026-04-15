const express = require('express');
const Joi = require('joi');
const router = express.Router();

// In-memory DB for demo (remplacez par MongoDB/PostgreSQL en prod)
let products = [
  { id: 1, nom: 'Produit 1', prix: 10.99, description: 'Description 1' },
  { id: 2, nom: 'Produit 2', prix: 20.50, description: 'Description 2' }
];
let nextId = 3;

// Validation schemas
const productSchema = Joi.object({
  nom: Joi.string().min(1).max(100).required(),
  prix: Joi.number().positive().precision(2).required(),
  description: Joi.string().max(500)
});

// GET all products
router.get('/', (req, res) => {
  res.json(products);
});

// GET product by ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ error: 'Produit non trouvé' });
  res.json(product);
});

// POST new product
router.post('/', async (req, res) => {
  const { error } = productSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  const newProduct = {
    id: nextId++,
    ...req.body
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT update product
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ error: 'Produit non trouvé' });

  const { error } = productSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  Object.assign(product, req.body);
  res.json(product);
});

// DELETE product
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ error: 'Produit non trouvé' });

  products.splice(index, 1);
  res.status(204).send();
});

module.exports = router;

