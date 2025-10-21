const express = require('express');
const router = express.Router();
const Experiencia = require('../models/Experiencia');

router.get('/', async (req, res) => {
  try {
    const experiencias = await Experiencia.find();
    res.json(experiencias);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const experiencia = await Experiencia.findById(req.params.id);
    if (!experiencia) return res.status(404).json({ message: 'Experiencia no encontrada' });
    res.json(experiencia);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  const experiencia = new Experiencia(req.body);
  try {
    const nuevaExperiencia = await experiencia.save();
    res.status(201).json(nuevaExperiencia);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const experiencia = await Experiencia.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!experiencia) return res.status(404).json({ message: 'Experiencia no encontrada' });
    res.json(experiencia);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const experiencia = await Experiencia.findByIdAndDelete(req.params.id);
    if (!experiencia) return res.status(404).json({ message: 'Experiencia no encontrada' });
    res.json({ message: 'Experiencia eliminada' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;