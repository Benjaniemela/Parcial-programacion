const express = require('express');
const router = express.Router();
const Taller = require('../models/Taller');


router.get('/', async (req, res) => {
  try {
    const talleres = await Taller.findAll();
    res.json({ estado: true, data: talleres });
  } catch (error) {
    res.status(500).json({
      estado: false,
      error: 'Error no se puede obtener taller',
      mensaje: error.message
    });
  }
});


router.get('/:id', async (req, res) => {
  try {
    const taller = await Taller.findByPk(req.params.id);
    
    if (!taller) {
      return res.status(404).json({
        estado: false,
        error: 'Taller no encontrado',
        mensaje: `No existe un taller con el ID ${req.params.id}`
      });
    }
    
    res.json({ estado: true, data: taller });
  } catch (error) {
    res.status(500).json({
      estado: false,
      error: 'Error no se puede obtener taller',
      mensaje: error.message
    });
  }
});

module.exports = router;