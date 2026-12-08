
// Importar la conexión con la base de datos MySQL
const db = require('../config/db');



// =====================================================
// OBTENER PRODUCTOS (GET)
// =====================================================

const obtenerProductos = async (req, res) => {

    try {
        // Consultar productos y obtener el nombre de su categoría
        const [productos] = await db.query(`
            SELECT
                p.id,
                p.nombre,
                p.precio,
                p.stock,
                p.id_categoria,
                c.nombre AS categoria
            FROM productos AS p
            LEFT JOIN categorias AS c
                ON p.id_categoria = c.id
            ORDER BY p.id ASC
        `);

        // Enviar los productos encontrados en formato JSON
        res.json(productos);

    } catch (error) {

        console.error('Error al obtener los productos:', error);

        res.status(500).json({
            mensaje: 'Error interno al obtener los productos'
        });
    }

};




// =====================================================
// CREAR PRODUCTO (POST)
// =====================================================

const crearProducto = async (req, res) => {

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
        const { nombre, precio, stock, id_categoria } = req.body;

        // Validar que el nombre sea texto y no esté vacío
        if (
            typeof nombre !== 'string' ||
            nombre.trim() === '' ||
            nombre.trim().length > 100
        ) {
            return res.status(400).json({
                mensaje: 'El nombre debe tener entre 1 y 100 caracteres'
            });
        }

        // Validar que precio, stock y categoría sean obligatorios
        if (
            precio === undefined || precio === null ||
            stock === undefined || stock === null ||
            id_categoria === undefined || id_categoria === null
        ) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        // Convertir los valores a números
        const precioNumero = Number(precio);
        const stockNumero = Number(stock);
        const categoriaNumero = Number(id_categoria);

        // Validar que los valores sean números válidos
        if (
            precio === '' || String(precio).trim() === '' ||
            stock === '' || String(stock).trim() === '' ||
            id_categoria === '' || String(id_categoria).trim() === '' ||
            typeof precio === 'boolean' ||
            typeof stock === 'boolean' ||
            typeof id_categoria === 'boolean' ||
            !Number.isFinite(precioNumero) ||
            !Number.isFinite(stockNumero) ||
            !Number.isInteger(categoriaNumero) ||
            categoriaNumero <= 0
        ) {
            return res.status(400).json({
                mensaje: 'El precio, stock y categoría deben ser números válidos'
            });
        }

        // Validar que el precio y el stock estén dentro de los límites permitidos
        if (
            precioNumero < 0 ||
            precioNumero > 99999999.99 ||
            stockNumero < 0 ||
            stockNumero > 2147483647
        ) {
            return res.status(400).json({
                mensaje: 'El precio o el stock superan los límites permitidos'
            });
        }

        // Validar que el stock sea un número entero
        if (!Number.isInteger(stockNumero)) {
            return res.status(400).json({
                mensaje: 'El stock debe ser un número entero'
            });
        }

        // Comprobar que la categoría exista en MySQL
        const [categorias] = await db.query(
            'SELECT id FROM categorias WHERE id = ?',
            [categoriaNumero]
        );

        // Si la categoría no existe, detener el registro
        if (categorias.length === 0) {
            return res.status(404).json({
                mensaje: 'La categoría seleccionada no existe'
            });
        }

        // Insertar el producto incluyendo su categoría
        const [resultado] = await db.query(
            `INSERT INTO productos
            (nombre, precio, stock, id_categoria)
            VALUES (?, ?, ?, ?)`,
            [nombre.trim(), precioNumero, stockNumero, categoriaNumero]
        );

        // Responder indicando que el producto fue creado
        res.status(201).json({
            mensaje: 'Producto registrado correctamente',
            id: resultado.insertId
        });

    } catch (error) {

        console.error('Error al registrar el producto:', error);

        res.status(500).json({
            mensaje: 'Error interno al registrar el producto'
        });
    }

};


// =====================================================
// ACTUALIZAR PRODUCTO (PUT)
// =====================================================

const actualizarProducto = async (req, res) => {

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

        // Obtener el ID del producto desde la URL
        const id = req.params.id;

        // Extraer los nuevos datos enviados en el cuerpo de la petición
        const { nombre, precio, stock, id_categoria } = req.body;

        // Validar que el ID sea un número entero positivo
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                mensaje: 'El ID del producto no es válido'
            });
        }

        // Validar que el nombre sea texto y tenga entre 1 y 100 caracteres
        if (
            typeof nombre !== 'string' ||
            nombre.trim() === '' ||
            nombre.trim().length > 100
        ) {
            return res.status(400).json({
                mensaje: 'El nombre debe tener entre 1 y 100 caracteres'
            });
        }

        // Validar que todos los campos sean obligatorios
        if (
            precio === undefined || precio === null ||
            stock === undefined || stock === null ||
            id_categoria === undefined || id_categoria === null
        ) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        // Convertir los valores a números
        const precioNumero = Number(precio);
        const stockNumero = Number(stock);
        const categoriaNumero = Number(id_categoria);

        // Validar que los valores sean números válidos
        if (
            precio === '' || String(precio).trim() === '' ||
            stock === '' || String(stock).trim() === '' ||
            id_categoria === '' || String(id_categoria).trim() === '' ||
            typeof precio === 'boolean' ||
            typeof stock === 'boolean' ||
            typeof id_categoria === 'boolean' ||
            !Number.isFinite(precioNumero) ||
            !Number.isFinite(stockNumero) ||
            !Number.isInteger(categoriaNumero) ||
            categoriaNumero <= 0
        ) {
            return res.status(400).json({
                mensaje: 'El precio, stock y categoría deben ser números válidos'
            });
        }

        // Validar que el precio y el stock estén dentro de los límites permitidos
        if (
            precioNumero < 0 ||
            precioNumero > 99999999.99 ||
            stockNumero < 0 ||
            stockNumero > 2147483647
        ) {
            return res.status(400).json({
                mensaje: 'El precio o el stock superan los límites permitidos'
            });
        }

        // Validar que el stock sea un número entero
        if (!Number.isInteger(stockNumero)) {
            return res.status(400).json({
                mensaje: 'El stock debe ser un número entero'
            });
        }

        // Comprobar si el producto existe en MySQL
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

        // Comprobar que la categoría exista en MySQL
        const [categorias] = await db.query(
            'SELECT id FROM categorias WHERE id = ?',
            [categoriaNumero]
        );

        // Si la categoría no existe, detener la actualización
        if (categorias.length === 0) {
            return res.status(404).json({
                mensaje: 'La categoría seleccionada no existe'
            });
        }

        // Actualizar los datos del producto incluyendo su categoría
        await db.query(
            `UPDATE productos
            SET nombre = ?, precio = ?, stock = ?, id_categoria = ?
            WHERE id = ?`,
            [nombre.trim(), precioNumero, stockNumero, categoriaNumero, id]
        );

        // Responder si la actualización fue exitosa
        res.json({
            mensaje: 'Producto actualizado correctamente'
        });

    } catch (error) {

        console.error('Error al actualizar el producto:', error);

        res.status(500).json({
            mensaje: 'Error interno al actualizar el producto'
        });
    }

};



// =====================================================
// ELIMINAR PRODUCTO (DELETE)
// =====================================================

const eliminarProducto = async (req, res) => {

    try {

        // Obtener el ID del producto desde la URL
        const id = req.params.id;

        // Validar que el ID sea un número entero positivo
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                mensaje: 'El ID del producto no es válido'
            });
        }

        // Comprobar si el producto existe
        const [productos] = await db.query(
            'SELECT id FROM productos WHERE id = ?',
            [id]
        );

        if (productos.length === 0) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        // Comprobar si el producto tiene movimientos registrados
        const [movimientos] = await db.query(
            'SELECT id FROM movimientos WHERE id_producto = ? LIMIT 1',
            [id]
        );

        if (movimientos.length > 0) {
            return res.status(409).json({
                mensaje: 'No se puede eliminar este producto porque tiene movimientos registrados'
            });
        }

        // Eliminar el producto
        const [resultado] = await db.query(
            'DELETE FROM productos WHERE id = ?',
            [id]
        );

        // Enviar respuesta si la eliminación fue exitosa
        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.json({
            mensaje: 'Producto eliminado correctamente'
        });

    } catch (error) {

        console.error('Error al eliminar el producto:', error);

        res.status(500).json({
            mensaje: 'Error interno al eliminar el producto'
        });
    }

};


// =====================================================
// OBTENER PRODUCTOS CON BAJO INVENTARIO (GET)
// =====================================================

const obtenerProductosBajoStock = async (req, res) => {

    try {
        // Consultar los productos cuyo stock sea de 5 unidades o menos
        const [productos] = await db.query(`
            SELECT
                id,
                nombre,
                precio,
                stock
            FROM productos
            WHERE stock <= 5
            ORDER BY stock ASC
        `);

        // Enviar los productos encontrados
        res.json(productos);

    } catch (error) {

        console.error('Error al obtener productos con bajo inventario:', error);

        res.status(500).json({
            mensaje: 'Error interno al obtener productos con bajo inventario'
        });
    }

};

// =====================================================
// EXPORTAR CONTROLADORES
// =====================================================

// Permitir que productoRoutes.js pueda utilizar estas funciones
module.exports = {
    obtenerProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
    obtenerProductosBajoStock
};
