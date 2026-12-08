// Importar mysql2 para trabajar con MySQL mediante promesas
const mysql = require('mysql2/promise');

// Cargar las variables de entorno del archivo .env
require('dotenv').config();

// Crear un grupo de conexiones con MySQL
const pool = mysql.createPool({

    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    // Configurar el límite de conexiones simultáneas
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,

    // Permitir recuperar la clave pública RSA en desarrollo local
    allowPublicKeyRetrieval: true
});

// Exportar el pool para utilizarlo en otros archivos
module.exports = pool;