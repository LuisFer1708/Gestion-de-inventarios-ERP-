
// Importar Express para crear un enrutador
const express = require('express');

// Crear un enrutador para las rutas del dashboard
const router = express.Router();

// Importar la función del controlador del dashboard
const {
    obtenerResumen
} = require('../controllers/dashboardController');


// =====================================================
// RUTAS DEL DASHBOARD
// =====================================================

// GET: consultar el resumen general del inventario
router.get('/', obtenerResumen);


// Exportar el enrutador para utilizarlo en server.js
module.exports = router;
