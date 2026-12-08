
// Importar la conexión con la base de datos MySQL
const db = require('../config/db');


// =====================================================
// OBTENER CATEGORÍAS (GET)
// =====================================================

const obtenerCategorias = async (req, res) => {

    try {
        // Consultar todas las categorías registradas en MySQL
        const [categorias] = await db.query(
            'SELECT * FROM categorias ORDER BY id ASC'
        );

        // Enviar las categorías encontradas en formato JSON
        res.json(categorias);

    } catch (error) {

        console.error('Error al obtener las categorías:', error);

        res.status(500).json({
            mensaje: 'Error interno al obtener las categorías'
        });
    }

};


// =====================================================
// CREAR CATEGORÍA (POST)
// =====================================================

const crearCategoria = async (req, res) => {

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
        const { nombre, descripcion } = req.body;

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

        // Validar que la descripción sea texto y no supere 255 caracteres
        if (
            descripcion !== undefined &&
            descripcion !== null &&
            (
                typeof descripcion !== 'string' ||
                descripcion.trim().length > 255
            )
        ) {
            return res.status(400).json({
                mensaje: 'La descripción debe ser texto y no superar los 255 caracteres'
            });
        }

        // Preparar los datos para guardarlos en MySQL
        const nombreLimpio = nombre.trim();
        const descripcionLimpia = descripcion?.trim() || null;

        // Insertar la nueva categoría en la tabla categorias
        const [resultado] = await db.query(
            'INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)',
            [nombreLimpio, descripcionLimpia]
        );

        // Responder con código 201 (recurso creado)
        res.status(201).json({
            mensaje: 'Categoría registrada correctamente',
            id: resultado.insertId
        });

    } catch (error) {

        // Detectar si el nombre ya existe (restricción UNIQUE)
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensaje: 'Ya existe una categoría con ese nombre'
            });
        }

        console.error('Error al registrar la categoría:', error);

        res.status(500).json({
            mensaje: 'Error interno al registrar la categoría'
        });
    }

};


// =====================================================
// ACTUALIZAR CATEGORÍA (PUT)
// =====================================================

const actualizarCategoria = async (req, res) => {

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

        // Obtener el ID de la categoría desde la URL
        const id = req.params.id;

        // Extraer los nuevos datos enviados en la petición
        const { nombre, descripcion } = req.body;

        // Validar que el ID sea un número entero positivo
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                mensaje: 'El ID de la categoría no es válido'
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

        // Validar que la descripción sea texto y no supere 255 caracteres
        if (
            descripcion !== undefined &&
            descripcion !== null &&
            (
                typeof descripcion !== 'string' ||
                descripcion.trim().length > 255
            )
        ) {
            return res.status(400).json({
                mensaje: 'La descripción debe ser texto y no superar los 255 caracteres'
            });
        }

        // Preparar los datos para actualizar
        const nombreLimpio = nombre.trim();
        const descripcionLimpia = descripcion?.trim() || null;

        // Comprobar si la categoría existe en MySQL
        const [categorias] = await db.query(
            'SELECT id FROM categorias WHERE id = ?',
            [id]
        );

        // Si no existe, responder con código 404
        if (categorias.length === 0) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada'
            });
        }

        // Actualizar los datos de la categoría en MySQL
        await db.query(
            'UPDATE categorias SET nombre = ?, descripcion = ? WHERE id = ?',
            [nombreLimpio, descripcionLimpia, id]
        );

        // Responder si la actualización fue exitosa
        res.json({
            mensaje: 'Categoría actualizada correctamente'
        });

    } catch (error) {

        // Detectar si el nuevo nombre ya pertenece a otra categoría
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensaje: 'Ya existe una categoría con ese nombre'
            });
        }

        console.error('Error al actualizar la categoría:', error);

        res.status(500).json({
            mensaje: 'Error interno al actualizar la categoría'
        });
    }

};


// =====================================================
// ELIMINAR CATEGORÍA (DELETE)
// =====================================================

const eliminarCategoria = async (req, res) => {

    try {
        // Obtener el ID de la categoría desde la URL
        const id = req.params.id;

        // Validar que el ID sea un número entero positivo
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                mensaje: 'El ID de la categoría no es válido'
            });
        }

        // Eliminar de MySQL la categoría que coincida con el ID
        const [resultado] = await db.query(
            'DELETE FROM categorias WHERE id = ?',
            [id]
        );

        // Comprobar si se encontró una categoría para eliminar
        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada'
            });
        }

        // Responder si la eliminación fue exitosa
        res.json({
            mensaje: 'Categoría eliminada correctamente'
        });

    } catch (error) {
        // Detectar si la categoría tiene productos asociados
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar la categoría porque tiene productos asociados'
            });
        }
        console.error('Error al eliminar la categoría:', error);

        res.status(500).json({
            mensaje: 'Error interno al eliminar la categoría'
        });
    }

};


// =====================================================
// EXPORTAR CONTROLADORES
// =====================================================

// Permitir que categoriaRoutes.js utilice estas funciones
module.exports = {
    obtenerCategorias,
    crearCategoria,
    actualizarCategoria,
    eliminarCategoria
};
