const express = require('express');
const router = express.Router();
const Libro = require('../models/Libro');

// GET /libros - Listar todos los libros
router.get('/', async (req, res) => {
  try {
    const libros = await Libro.findAll();
    res.json({ estado: true, data: libros });
  } catch (error) {
    res.status(500).json({
      estado: false,
      error: 'Error no se puede obtener los libro',
      mensaje: error.message
    });
  }
});


router.get('/:id', async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id);
    
    if (!libro) {
      return res.status(404).json({
        estado: false,
        error: 'Libro no encontrado',
        mensaje: `No existe un libro con el ID ${req.params.id}`
      });
    }
    
    res.json({ estado: true, data: libro });
  } catch (error) {
    res.status(500).json({
      estado: false,
      error: 'Error no se puede obtener los libro',
      mensaje: error.message
    });
  }
});

module.exports = router;