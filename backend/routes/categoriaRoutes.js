
// Importar Express para crear un enrutador
const express = require('express');

// Crear un enrutador para organizar las rutas de categorías
const router = express.Router();

// Importar las funciones del controlador de categorías
const {
    obtenerCategorias,
    crearCategoria,
    actualizarCategoria,
    eliminarCategoria
} = require('../controllers/categoriaController');


// =====================================================
// RUTAS DE CATEGORÍAS
// =====================================================

// GET: consultar todas las categorías
router.get('/', obtenerCategorias);

// POST: registrar una nueva categoría
router.post('/', crearCategoria);

// PUT: actualizar una categoría según su ID
router.put('/:id', actualizarCategoria);

// DELETE: eliminar una categoría según su ID
router.delete('/:id', eliminarCategoria);


// Exportar el enrutador para utilizarlo en server.js
module.exports = router;
