
// Importar la conexión con la base de datos MySQL
const db = require('../config/db');


// =====================================================
// OBTENER RESUMEN DEL INVENTARIO (GET)
// =====================================================

const obtenerResumen = async (req, res) => {

    try {

        // Consultar la cantidad total de productos
        const [productos] = await db.query(`
            SELECT COUNT(*) AS total
            FROM productos
        `);

        // Consultar la cantidad total de categorías
        const [categorias] = await db.query(`
            SELECT COUNT(*) AS total
            FROM categorias
        `);

        // Consultar la cantidad total de proveedores
        const [proveedores] = await db.query(`
            SELECT COUNT(*) AS total
            FROM proveedores
        `);

        // Consultar cuántos productos tienen bajo inventario
        const [bajoStock] = await db.query(`
            SELECT COUNT(*) AS total
            FROM productos
            WHERE stock <= 5
        `);

        // Calcular el valor total del inventario
        const [valorInventario] = await db.query(`
            SELECT SUM(precio * stock) AS total
            FROM productos
        `);

        // Enviar todos los indicadores en una sola respuesta
        res.json({
            totalProductos: productos[0].total,
            totalCategorias: categorias[0].total,
            totalProveedores: proveedores[0].total,
            productosBajoStock: bajoStock[0].total,
            valorTotalInventario: valorInventario[0].total || 0
        });

    } catch (error) {

        console.error('Error al obtener el resumen del inventario:', error);

        res.status(500).json({
            mensaje: 'Error interno al obtener el resumen del inventario'
        });

    }

};


// =====================================================
// EXPORTAR CONTROLADORES
// =====================================================

module.exports = {
    obtenerResumen
};
