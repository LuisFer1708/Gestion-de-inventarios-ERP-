
// Importar la conexión con la base de datos MySQL
const db = require('../config/db');


// =====================================================
// OBTENER PROVEEDORES (GET)
// =====================================================

const obtenerProveedores = async (req, res) => {

    try {
        // Consultar todos los registros de la tabla proveedores
        const [proveedores] = await db.query(
            'SELECT * FROM proveedores ORDER BY id ASC'
        );

        // Enviar los proveedores encontrados en formato JSON
        res.json(proveedores);

    } catch (error) {

        console.error('Error al obtener los proveedores:', error);

        res.status(500).json({
            mensaje: 'Error interno al obtener los proveedores'
        });
    }

};


// =====================================================
// CREAR PROVEEDOR (POST)
// =====================================================

const crearProveedor = async (req, res) => {

    try {

        // Validar que el cuerpo de la petición sea un objeto
        if (
            !req.body ||
            typeof req.body !== 'object' ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                mensaje: 'Los datos enviados no son válidos'
            });
        }

        // Extraer los datos enviados en el cuerpo de la petición
        const { nombre, telefono, correo, direccion } = req.body;

        // Validar que el nombre tenga entre 1 y 100 caracteres
        if (
            typeof nombre !== 'string' ||
            nombre.trim() === '' ||
            nombre.trim().length > 100
        ) {
            return res.status(400).json({
                mensaje: 'El nombre debe tener entre 1 y 100 caracteres'
            });
        }

        // Validar tipo de dato y longitud de los campos opcionales
        if (
            (telefono !== undefined && telefono !== null &&
                (typeof telefono !== 'string' || telefono.trim().length > 20)) ||

            (correo !== undefined && correo !== null &&
                (typeof correo !== 'string' || correo.trim().length > 1000)) ||

            (direccion !== undefined && direccion !== null &&
                (typeof direccion !== 'string' || direccion.trim().length > 2500))
        ) {
            return res.status(400).json({
                mensaje: 'El teléfono, correo o dirección superan los límites permitidos o tienen un formato de dato incorrecto'
            });
        }

        // Limpiar los espacios de los datos recibidos
        const telefonoLimpio = telefono?.trim() || null;
        const correoLimpio = correo?.trim() || null;
        const direccionLimpia = direccion?.trim() || null;

        // Insertar el proveedor en la base de datos
        const [resultado] = await db.query(
            `INSERT INTO proveedores
            (nombre, telefono, correo, direccion)
            VALUES (?, ?, ?, ?)`,
            [nombre.trim(), telefonoLimpio, correoLimpio, direccionLimpia]
        );

        // Responder indicando que el proveedor fue creado
        res.status(201).json({
            mensaje: 'Proveedor registrado correctamente',
            id: resultado.insertId
        });

    } catch (error) {

        console.error('Error al registrar el proveedor:', error);

        res.status(500).json({
            mensaje: 'Error interno al registrar el proveedor'
        });
    }

};


// =====================================================
// ACTUALIZAR PROVEEDOR (PUT)
// =====================================================

const actualizarProveedor = async (req, res) => {

    try {

        // Validar que el cuerpo de la petición sea un objeto
        if (
            !req.body ||
            typeof req.body !== 'object' ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                mensaje: 'Los datos enviados no son válidos'
            });
        }

        // Obtener el ID del proveedor desde la URL
        const id = req.params.id;

        // Extraer los nuevos datos enviados en el cuerpo de la petición
        const { nombre, telefono, correo, direccion } = req.body;

        // Validar que el ID sea un número entero positivo
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                mensaje: 'El ID del proveedor no es válido'
            });
        }

        // Validar que el nombre tenga entre 1 y 100 caracteres
        if (
            typeof nombre !== 'string' ||
            nombre.trim() === '' ||
            nombre.trim().length > 100
        ) {
            return res.status(400).json({
                mensaje: 'El nombre debe tener entre 1 y 100 caracteres'
            });
        }

        // Validar tipo de dato y longitud de los campos opcionales
        if (
            (telefono !== undefined && telefono !== null &&
                (typeof telefono !== 'string' || telefono.trim().length > 20)) ||

            (correo !== undefined && correo !== null &&
                (typeof correo !== 'string' || correo.trim().length > 1000)) ||

            (direccion !== undefined && direccion !== null &&
                (typeof direccion !== 'string' || direccion.trim().length > 2500))
        ) {
            return res.status(400).json({
                mensaje: 'El teléfono, correo o dirección superan los límites permitidos o tienen un formato de dato incorrecto'
            });
        }

        // Limpiar los espacios de los datos recibidos
        const telefonoLimpio = telefono?.trim() || null;
        const correoLimpio = correo?.trim() || null;
        const direccionLimpia = direccion?.trim() || null;

        // Comprobar si el proveedor existe en MySQL
        const [proveedores] = await db.query(
            'SELECT id FROM proveedores WHERE id = ?',
            [id]
        );

        // Si no existe, responder con código 404
        if (proveedores.length === 0) {
            return res.status(404).json({
                mensaje: 'Proveedor no encontrado'
            });
        }

        // Actualizar los datos del proveedor en MySQL
        await db.query(
            `UPDATE proveedores
            SET nombre = ?, telefono = ?, correo = ?, direccion = ?
            WHERE id = ?`,
            [nombre.trim(), telefonoLimpio, correoLimpio, direccionLimpia, id]
        );

        // Responder si la actualización fue exitosa
        res.json({
            mensaje: 'Proveedor actualizado correctamente'
        });

    } catch (error) {

        console.error('Error al actualizar el proveedor:', error);

        res.status(500).json({
            mensaje: 'Error interno al actualizar el proveedor'
        });
    }

};

// =====================================================
// ELIMINAR PROVEEDOR (DELETE)
// =====================================================

const eliminarProveedor = async (req, res) => {

    try {
        // Obtener el ID del proveedor desde la URL
        const id = req.params.id;

        // Validar que el ID sea un número entero positivo
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                mensaje: 'El ID del proveedor no es válido'
            });
        }

        // Comprobar si el proveedor existe en MySQL
        const [proveedores] = await db.query(
            'SELECT id FROM proveedores WHERE id = ?',
            [id]
        );

        // Si no existe, responder con código 404
        if (proveedores.length === 0) {
            return res.status(404).json({
                mensaje: 'Proveedor no encontrado'
            });
        }

        // Eliminar el proveedor de la base de datos
        await db.query(
            'DELETE FROM proveedores WHERE id = ?',
            [id]
        );

        // Responder si la eliminación fue exitosa
        res.json({
            mensaje: 'Proveedor eliminado correctamente'
        });

    } catch (error) {

        console.error('Error al eliminar el proveedor:', error);

        res.status(500).json({
            mensaje: 'Error interno al eliminar el proveedor'
        });
    }

};

// =====================================================
// EXPORTAR CONTROLADORES
// =====================================================

module.exports = {
    obtenerProveedores,
    crearProveedor,
    actualizarProveedor,
    eliminarProveedor
};
