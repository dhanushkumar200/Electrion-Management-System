const express = require('express');
const router = express.Router();
const Material = require('../models/Material');

// Get all materials
router.get('/', async (req, res) => {
  try {
    const materials = await Material.find().sort({ purchaseDate: -1 });
    res.json(materials);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Add new material
router.post('/', async (req, res) => {
  try {
    const newMaterial = new Material(req.body);
    // calculate total cost just in case
    if (!newMaterial.totalCost) {
       newMaterial.totalCost = newMaterial.quantity * newMaterial.price;
    }
    const savedMaterial = await newMaterial.save();
    res.json(savedMaterial);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete material
router.delete('/:id', async (req, res) => {
  try {
    await Material.findByIdAndDelete(req.params.id);
    res.json({ message: 'Material deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
