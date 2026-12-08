# Sistema de Gestión de Inventario

Aplicación web para la administración y el control de inventarios, desarrollada con JavaScript, Node.js, Express y MySQL.

El sistema permite gestionar productos, categorías, proveedores y movimientos de inventario mediante una interfaz web conectada a una base de datos relacional.

## Capturas de pantalla

### Dashboard
![Dashboard](screenshots/DashBoard.png)

### Gestión de productos
![Productos](screenshots/Productos.png)

### Gestión de categorías
![Categorías](screenshots/Categorias.png)

### Gestión de proveedores
![Proveedores](screenshots/Proveedores.png)

### Movimientos de inventario
![Movimientos](screenshots/Movimientos.png)
## Funcionalidades

- **Gestión de productos:** registro, consulta, edición y eliminación de productos.
- **Gestión de categorías:** administración de las categorías de productos.
- **Gestión de proveedores:** registro y administración de proveedores.
- **Control de inventario:** actualización de existencias mediante entradas y salidas de productos.
- **Historial de movimientos:** consulta de los movimientos registrados en el inventario.
- **Dashboard:** visualización de información general del inventario.
- **Exportación a Excel:** generación de archivos Excel con la información de los productos.

## Tecnologías utilizadas

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express 5
- MySQL2
- CORS
- dotenv

### Base de datos
- MySQL
- MySQL Workbench

## Estructura del proyecto

```text
gestion-inventario/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── categoriaController.js
│   │   ├── dashboardController.js
│   │   ├── movimientoController.js
│   │   ├── productoController.js
│   │   └── proveedorController.js
│   │
│   ├── routes/
│   │   ├── categoriaRoutes.js
│   │   ├── dashboardRoutes.js
│   │   ├── movimientoRoutes.js
│   │   ├── productoRoutes.js
│   │   └── proveedorRoutes.js
│   │
│   └── server.js
│
├── database/
│   └── gestion_inventario.sql
│
├── frontend/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── app.js
│   └── index.html
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Requisitos previos

Antes de ejecutar el proyecto necesitas:

- Node.js y npm.
- MySQL Server.
- MySQL Workbench (recomendado).
- Un navegador web.

## Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/LuisFer1708/Gestion-de-inventarios-ERP-.git
```

### 2. Entrar al proyecto

```bash
cd Gestion-de-inventarios-ERP-
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Crear la base de datos

Abre MySQL Workbench e importa el archivo:

```text
database/gestion_inventario.sql
```

Este archivo contiene la estructura necesaria para crear las cuatro tablas del sistema:

- categorias
- productos
- proveedores
- movimientos

### 5. Configurar las variables de entorno

Crea un archivo `.env` en la raíz del proyecto, tomando como referencia `.env.example`.

Configura tus propias credenciales de MySQL:

```env
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_password
DB_NAME=gestion_inventario
PORT=3000
```

**Importante:** no compartas ni publiques tu archivo `.env`. Contiene credenciales privadas.

### 6. Iniciar el servidor

Desde la carpeta principal del proyecto, ejecuta:

```bash
npm start
```

Si la conexión es correcta, deberás observar un mensaje indicando que la conexión con MySQL fue exitosa y que el servidor está escuchando en el puerto 3000.

### 7. Abrir la aplicación

Abre el archivo `frontend/index.html` en tu navegador.

Asegúrate de que el servidor backend esté funcionando mientras utilizas la aplicación.

## Base de datos

La aplicación utiliza una base de datos relacional MySQL con cuatro tablas principales:

- **categorias:** almacena las categorías de productos.
- **productos:** contiene la información de los productos y sus existencias.
- **proveedores:** almacena los datos de los proveedores.
- **movimientos:** registra las entradas y salidas de productos.

Se utilizan claves primarias y foráneas para mantener las relaciones entre las tablas.

## Objetivo del proyecto

Este proyecto fue desarrollado como práctica independiente para aplicar conocimientos de desarrollo web, programación con JavaScript, creación de APIs REST, conexión a bases de datos relacionales y operaciones SQL.

También permitió trabajar con validaciones, manejo de errores, consultas parametrizadas y organización del código mediante controladores y rutas.

## Autor

Desarrollado como proyecto personal de portafolio por un egresado de la Licenciatura en Tecnologías de la Información.