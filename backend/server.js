
// Importar Express y la conexión con MySQL
const express = require('express');
const db = require('./config/db');
const cors = require('cors');

// Crear la aplicación de Express
const app = express();

// Configurar el puerto del servidor
const PORT = process.env.PORT || 3000;

// =====================================================
// CONFIGURACIÓN DEL SERVIDOR
// =====================================================

// Permitir solicitudes desde el frontend
app.use(cors());

// Permitir recibir datos JSON con un límite de tamaño
app.use(express.json({ limit: '10kb' }));

// =====================================================
// IMPORTAR Y REGISTRAR LAS RUTAS
// =====================================================

const productoRoutes = require('./routes/productoRoutes');
const categoriaRoutes = require('./routes/categoriaRoutes');
const proveedorRoutes = require('./routes/proveedorRoutes');
const movimientoRoutes = require('./routes/movimientoRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

app.use('/api/productos', productoRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/proveedores', proveedorRoutes);
app.use('/api/movimientos', movimientoRoutes);
app.use('/api/dashboard', dashboardRoutes);

// =====================================================
// RUTA PRINCIPAL
// =====================================================

app.get('/', (req, res) => {
    res.send('¡Sistema de inventarios funcionando!');
});

// =====================================================
// INICIAR SERVIDOR
// =====================================================

const iniciarServidor = async () => {

    try {

        // Comprobar la conexión con MySQL
        await db.query('SELECT 1');

        console.log('¡Conexión con MySQL exitosa!');

        // Iniciar el servidor después de conectar con MySQL
        app.listen(PORT, () => {
            console.log(`Servidor escuchando en http://localhost:${PORT}`);
        });

    } catch (error) {

        console.error('No se pudo conectar con MySQL:', error.message);

        process.exit(1);
    }
};

iniciarServidor();

