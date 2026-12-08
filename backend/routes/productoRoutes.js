
// Importar Express para crear un enrutador
const express = require('express');

// Crear un enrutador para organizar las rutas de productos
const router = express.Router();

// Importar las funciones del controlador de productos
const {
    obtenerProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
    obtenerProductosBajoStock
} = require('../controllers/productoController');


// =====================================================
// RUTAS DE PRODUCTOS
// =====================================================

// GET: consultar todos los productos
router.get('/', obtenerProductos);

// GET: consultar productos con bajo inventario
router.get('/bajo-stock', obtenerProductosBajoStock);

// POST: registrar un nuevo producto
router.post('/', crearProducto);

// PUT: actualizar un producto según su ID
router.put('/:id', actualizarProducto);

// DELETE: eliminar un producto según su ID
router.delete('/:id', eliminarProducto);


// Exportar el enrutador para utilizarlo en server.js
module.exports = router;
