
// Importar la conexión con la base de datos MySQL
const db = require('../config/db');


// =====================================================
// OBTENER MOVIMIENTOS (GET)
// =====================================================

const obtenerMovimientos = async (req, res) => {

    try {
        // Consultar los movimientos junto con el nombre del producto
        const [movimientos] = await db.query(`
            SELECT
                m.id,
                m.id_producto,
                p.nombre AS producto,
                m.tipo,
                m.cantidad,
                m.fecha,
                m.observacion
            FROM movimientos AS m
            INNER JOIN productos AS p
                ON m.id_producto = p.id
            ORDER BY m.fecha DESC, m.id DESC
        `);

        // Enviar los movimientos encontrados en formato JSON
        res.json(movimientos);

    } catch (error) {

        console.error('Error al obtener los movimientos:', error);

        res.status(500).json({
            mensaje: 'Error interno al obtener los movimientos'
        });
    }

};


// =====================================================
// REGISTRAR MOVIMIENTO (POST)
// =====================================================

const crearMovimiento = async (req, res) => {

    let conexion;
    let transaccionIniciada = false;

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
        const { id_producto, tipo, cantidad, observacion } = req.body;

        // Convertir los valores numéricos
        const productoNumero = Number(id_producto);
        const cantidadNumero = Number(cantidad);

        // Validar el ID del producto
        if (
            id_producto === undefined ||
            id_producto === null ||
            String(id_producto).trim() === '' ||
            typeof id_producto === 'boolean' ||
            !Number.isInteger(productoNumero) ||
            productoNumero <= 0 ||
            productoNumero > 2147483647
        ) {
            return res.status(400).json({
                mensaje: 'El ID del producto no es válido'
            });
        }

        // Validar el tipo de movimiento
        if (tipo !== 'entrada' && tipo !== 'salida') {
            return res.status(400).json({
                mensaje: 'El tipo debe ser entrada o salida'
            });
        }

        // Validar la cantidad
        if (
            cantidad === undefined ||
            cantidad === null ||
            String(cantidad).trim() === '' ||
            typeof cantidad === 'boolean' ||
            !Number.isInteger(cantidadNumero) ||
            cantidadNumero <= 0 ||
            cantidadNumero > 2147483647
        ) {
            return res.status(400).json({
                mensaje: 'La cantidad debe ser un número entero entre 1 y 2147483647'
            });
        }

        // Validar que la observación sea texto y no supere 255 caracteres
        if (
            observacion !== undefined &&
            observacion !== null &&
            (
                typeof observacion !== 'string' ||
                observacion.trim().length > 255
            )
        ) {
            return res.status(400).json({
                mensaje: 'La observación debe ser texto y no superar los 255 caracteres'
            });
        }

        // Limpiar la observación
        const observacionLimpia = observacion?.trim() || null;

        // Obtener una conexión para realizar la transacción
        conexion = await db.getConnection();

        // Iniciar la transacción
        await conexion.beginTransaction();
        transaccionIniciada = true;

        // Consultar el producto y bloquear su registro durante la operación
        const [productos] = await conexion.query(
            'SELECT id, stock FROM productos WHERE id = ? FOR UPDATE',
            [productoNumero]
        );

        // Comprobar que el producto exista
        if (productos.length === 0) {
            await conexion.rollback();
            transaccionIniciada = false;

            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        // Obtener el stock actual del producto
        const stockActual = productos[0].stock;

        // Comprobar que una entrada no supere el límite de INT de MySQL
        if (
            tipo === 'entrada' &&
            stockActual + cantidadNumero > 2147483647
        ) {
            await conexion.rollback();
            transaccionIniciada = false;

            return res.status(400).json({
                mensaje: 'La entrada supera el límite máximo de stock permitido'
            });
        }

        // Comprobar que haya suficiente stock para una salida
        if (tipo === 'salida' && stockActual < cantidadNumero) {
            await conexion.rollback();
            transaccionIniciada = false;

            return res.status(400).json({
                mensaje: 'No hay suficiente stock para realizar esta salida',
                stockActual: stockActual
            });
        }

        // Actualizar el stock según el tipo de movimiento
        if (tipo === 'entrada') {

            await conexion.query(
                'UPDATE productos SET stock = stock + ? WHERE id = ?',
                [cantidadNumero, productoNumero]
            );

        } else {

            await conexion.query(
                'UPDATE productos SET stock = stock - ? WHERE id = ?',
                [cantidadNumero, productoNumero]
            );

        }

        // Registrar el movimiento en la tabla movimientos
        const [resultado] = await conexion.query(
            `INSERT INTO movimientos
            (id_producto, tipo, cantidad, observacion)
            VALUES (?, ?, ?, ?)`,
            [
                productoNumero,
                tipo,
                cantidadNumero,
                observacionLimpia
            ]
        );

        // Confirmar los cambios en MySQL
        await conexion.commit();
        transaccionIniciada = false;

        // Responder indicando que el movimiento fue registrado
        res.status(201).json({
            mensaje: 'Movimiento registrado correctamente',
            id: resultado.insertId
        });

    } catch (error) {

        // Deshacer los cambios si ocurre algún error
        if (conexion && transaccionIniciada) {

            try {
                await conexion.rollback();
            } catch (errorRollback) {
                console.error('Error al deshacer la transacción:', errorRollback);
            }

            transaccionIniciada = false;
        }

        // Manejar errores durante el registro
        console.error('Error al registrar el movimiento:', error);

        res.status(500).json({
            mensaje: 'Error interno al registrar el movimiento'
        });

    } finally {

        // Liberar la conexión para que pueda reutilizarse
        if (conexion) {
            conexion.release();
        }

    }

};

// =====================================================
// OBTENER MOVIMIENTOS POR PRODUCTO (GET)
// =====================================================

const obtenerMovimientosPorProducto = async (req, res) => {

    try {
        // Obtener el ID del producto desde la URL
        const id = req.params.id;

        // Validar que el ID sea un número entero positivo
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                mensaje: 'El ID del producto no es válido'
            });
        }

        // Comprobar que el producto exista
        const [productos] = await db.query(
            'SELECT id FROM productos WHERE id = ?',
            [id]
        );

        // Si no existe, responder con código 404
        if (productos.length === 0) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        // Consultar los movimientos correspondientes al producto
        const [movimientos] = await db.query(`
            SELECT
                m.id,
                m.id_producto,
                p.nombre AS producto,
                m.tipo,
                m.cantidad,
                m.fecha,
                m.observacion
            FROM movimientos AS m
            INNER JOIN productos AS p
                ON m.id_producto = p.id
            WHERE m.id_producto = ?
            ORDER BY m.fecha DESC, m.id DESC
        `, [id]);

        // Enviar los movimientos encontrados
        res.json(movimientos);

    } catch (error) {

        console.error('Error al obtener los movimientos del producto:', error);

        res.status(500).json({
            mensaje: 'Error interno al obtener los movimientos del producto'
        });
    }

};

// =====================================================
// EXPORTAR FUNCIONES
// =====================================================

module.exports = {
    obtenerMovimientos,
    crearMovimiento,
    obtenerMovimientosPorProducto
};
