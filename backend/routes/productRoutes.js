const express = require('express');
const router = express.Router();

// Dummy product data (you can replace this with DB logic)
const products = [
  { id: 1, name: "CRM Basic", description: "Basic CRM plan for small teams." },
  { id: 2, name: "CRM Pro", description: "Pro plan with advanced automation." },
];

// GET /api/products
router.get('/', (req, res) => {
  res.json(products);
});

module.exports = router;
