// Importar Express para crear un enrutador
const express = require('express');

// Crear un enrutador para organizar las rutas de proveedores
const router = express.Router();

// Importar las funciones del controlador de proveedores
const {
    obtenerProveedores,
    crearProveedor,
    actualizarProveedor,
    eliminarProveedor
} = require('../controllers/proveedorController');


// =====================================================
// RUTAS DE PROVEEDORES
// =====================================================

// GET: consultar todos los proveedores
router.get('/', obtenerProveedores);

// POST: registrar un nuevo proveedor
router.post('/', crearProveedor);

// PUT: actualizar un proveedor según su ID
router.put('/:id', actualizarProveedor);

// DELETE: eliminar un proveedor según su ID
router.delete('/:id', eliminarProveedor);


// Exportar el enrutador para utilizarlo en server.js
module.exports = router;