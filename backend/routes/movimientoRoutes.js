// Importar Express para crear un enrutador
const express = require('express');

// Crear un enrutador para organizar las rutas de movimientos
const router = express.Router();

// Importar las funciones del controlador de movimientos
const {
    obtenerMovimientos,
    crearMovimiento,
    obtenerMovimientosPorProducto
} = require('../controllers/movimientoController');


// =====================================================
// RUTAS DE MOVIMIENTOS
// =====================================================

// GET: consultar todos los movimientos
router.get('/', obtenerMovimientos);

// GET: consultar movimientos de un producto específico
router.get('/producto/:id', obtenerMovimientosPorProducto);

// POST: registrar un nuevo movimiento
router.post('/', crearMovimiento);


// Exportar el enrutador para utilizarlo en server.js
module.exports = router;