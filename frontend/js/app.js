
// =====================================================
// SISTEMA DE NOTIFICACIONES
// =====================================================

const mostrarNotificacion = (mensaje) => {

    // Crear el contenedor si todavía no existe
    let contenedor = document.getElementById('contenedorNotificaciones');

    if (!contenedor) {

        contenedor = document.createElement('div');

        contenedor.id = 'contenedorNotificaciones';

        document.body.appendChild(contenedor);

        // Estilos del contenedor y las notificaciones
        const estilos = document.createElement('style');

        estilos.textContent = `
            #contenedorNotificaciones {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                display: flex;
                flex-direction: column;
                gap: 10px;
                width: min(350px, calc(100% - 40px));
            }

            .notificacion {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 16px 18px;
                border-radius: 10px;
                background: #ffffff;
                color: #1e293b;
                font-size: 14px;
                font-weight: 500;
                box-shadow: 0 8px 25px rgba(15, 23, 42, 0.15);
                border-left: 5px solid;
                animation: aparecerNotificacion 0.3s ease;
            }

            .notificacion.exito {
                border-left-color: #16a34a;
            }

            .notificacion.error {
                border-left-color: #dc2626;
            }

            .notificacion-icono {
                font-size: 20px;
                font-weight: bold;
            }

            .notificacion.exito .notificacion-icono {
                color: #16a34a;
            }

            .notificacion.error .notificacion-icono {
                color: #dc2626;
            }

            @keyframes aparecerNotificacion {
                from {
                    opacity: 0;
                    transform: translateX(30px);
                }

                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }

            @keyframes desaparecerNotificacion {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }

                to {
                    opacity: 0;
                    transform: translateX(30px);
                }
            }
        `;

        document.head.appendChild(estilos);
    }

    // Identificar si el mensaje corresponde a un error
    const esError = /error|no se pudo|no hay suficiente|ocurrió|no se encontró|no se pudieron/i.test(mensaje);

    const tipo = esError ? 'error' : 'exito';

    // Crear la notificación
    const notificacion = document.createElement('div');

    notificacion.className = `notificacion ${tipo}`;

    const icono = document.createElement('span');

    icono.className = 'notificacion-icono';

    icono.textContent = esError ? '✕' : '✓';

    const texto = document.createElement('span');

    texto.textContent = mensaje;

    notificacion.appendChild(icono);
    notificacion.appendChild(texto);

    contenedor.appendChild(notificacion);

    // Desaparecer automáticamente después de 4 segundos
    setTimeout(() => {

        notificacion.style.animation =
            'desaparecerNotificacion 0.3s ease forwards';

        setTimeout(() => {
            notificacion.remove();
        }, 300);

    }, 4000);

};


// =====================================================
// VENTANA DE CONFIRMACIÓN PERSONALIZADA
// =====================================================

const confirmarEliminacion = (mensaje) => {

    return new Promise((resolve) => {

        // Crear fondo de la ventana
        const fondo = document.createElement('div');

        fondo.style.cssText = `
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.6);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            padding: 20px;
        `;

        // Crear cuadro de confirmación
        const ventana = document.createElement('div');

        ventana.style.cssText = `
            background: white;
            padding: 28px;
            border-radius: 14px;
            width: 100%;
            max-width: 400px;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
            text-align: center;
        `;

        // Crear icono
        const icono = document.createElement('div');
        icono.textContent = '⚠';
        icono.style.cssText = 'font-size: 32px; margin-bottom: 12px;';

        // Crear título
        const titulo = document.createElement('h3');
        titulo.textContent = 'Confirmar eliminación';
        titulo.style.cssText = 'margin-bottom: 10px; color: #172554;';

        // Crear mensaje
        const textoMensaje = document.createElement('p');
        textoMensaje.textContent = mensaje;
        textoMensaje.style.cssText = 'color: #64748b; margin-bottom: 24px;';

        // Crear contenedor de botones
        const contenedorBotones = document.createElement('div');

        contenedorBotones.style.cssText = `
            display: flex;
            justify-content: center;
            gap: 10px;
        `;

        // Crear botón cancelar
        const botonCancelar = document.createElement('button');
        botonCancelar.id = 'btnCancelarEliminacion';
        botonCancelar.textContent = 'Cancelar';

        botonCancelar.style.cssText = `
            background: #64748b;
            color: white;
            border: none;
            padding: 10px 18px;
            border-radius: 7px;
            cursor: pointer;
        `;

        // Crear botón eliminar
        const botonConfirmar = document.createElement('button');
        botonConfirmar.id = 'btnConfirmarEliminacion';
        botonConfirmar.textContent = 'Eliminar';

        botonConfirmar.style.cssText = `
            background: #dc2626;
            color: white;
            border: none;
            padding: 10px 18px;
            border-radius: 7px;
            cursor: pointer;
        `;

        // Agregar elementos a la ventana
        contenedorBotones.appendChild(botonCancelar);
        contenedorBotones.appendChild(botonConfirmar);

        ventana.appendChild(icono);
        ventana.appendChild(titulo);
        ventana.appendChild(textoMensaje);
        ventana.appendChild(contenedorBotones);

        fondo.appendChild(ventana);
        document.body.appendChild(fondo);

        // Cerrar ventana y devolver resultado
        const finalizar = (resultado) => {
            fondo.remove();
            resolve(resultado);
        };

        botonCancelar.addEventListener('click', () => finalizar(false));

        botonConfirmar.addEventListener('click', () => finalizar(true));

        // Cerrar al pulsar fuera del cuadro
        fondo.addEventListener('click', (evento) => {
            if (evento.target === fondo) {
                finalizar(false);
            }
        });

    });

};

// =====================================================
// OBTENER DATOS DEL DASHBOARD
// =====================================================

const obtenerResumen = async () => {

    try {

        const respuesta = await fetch('http://localhost:3000/api/dashboard');

        if (!respuesta.ok) {
            throw new Error('No se pudieron obtener los datos del dashboard');
        }

        const datos = await respuesta.json();

        // Actualizar las tarjetas del dashboard
        document.getElementById('totalProductos').textContent =
            datos.totalProductos;

        document.getElementById('totalCategorias').textContent =
            datos.totalCategorias;

        document.getElementById('totalProveedores').textContent =
            datos.totalProveedores;

        document.getElementById('productosBajoStock').textContent =
            datos.productosBajoStock;

        // Mostrar el valor total del inventario
        document.getElementById('valorTotalInventario').textContent =
            Number(datos.valorTotalInventario).toLocaleString('es-MX', {
                style: 'currency',
                currency: 'MXN'
            });

        // Cargar los gráficos
        await obtenerGraficos();

    } catch (error) {

        console.error('Error al cargar el dashboard:', error);

    }

};

// =====================================================
// VARIABLES PARA LOS GRÁFICOS
// =====================================================

let graficoCategorias = null;
let graficoDisponibilidad = null;


// =====================================================
// OBTENER DATOS Y CREAR GRÁFICOS
// =====================================================

const obtenerGraficos = async () => {

    try {

        // Obtener productos desde el backend
        const respuesta = await fetch('http://localhost:3000/api/productos');

        if (!respuesta.ok) {
            throw new Error('No se pudieron obtener los productos');
        }

        const productos = await respuesta.json();


        // =====================================================
        // GRÁFICO DE PRODUCTOS POR CATEGORÍA
        // =====================================================

        const productosPorCategoria = {};

        productos.forEach((producto) => {

            const categoria = producto.categoria || 'Sin categoría';

            productosPorCategoria[categoria] =
                (productosPorCategoria[categoria] || 0) + 1;

        });

        const etiquetasCategorias = Object.keys(productosPorCategoria);

        const cantidadesCategorias = Object.values(productosPorCategoria);


        // Destruir gráfico anterior si existe
        if (graficoCategorias) {
            graficoCategorias.destroy();
        }

        graficoCategorias = new Chart(
            document.getElementById('graficoCategorias'),
            {
                type: 'bar',

                data: {
                    labels: etiquetasCategorias,

                    datasets: [{
                        label: 'Cantidad de productos',
                        data: cantidadesCategorias,
                        backgroundColor: '#2563eb',
                        borderRadius: 6
                    }]
                },

                options: {
                    responsive: true,
                    maintainAspectRatio: false,

                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                precision: 0
                            }
                        }
                    },

                    plugins: {
                        legend: {
                            display: false
                        }
                    }
                }
            }
        );


        // =====================================================
        // GRÁFICO DE DISPONIBILIDAD DEL INVENTARIO
        // =====================================================

        let stockBajo = 0;
        let conExistencias = 0;
        let agotados = 0;

        productos.forEach((producto) => {

            const stock = Number(producto.stock);

            if (stock === 0) {
                agotados++;
            } else if (stock <= 5) {
                stockBajo++;
            } else {
                conExistencias++;
            }

        });


        // Destruir gráfico anterior si existe
        if (graficoDisponibilidad) {
            graficoDisponibilidad.destroy();
        }

        graficoDisponibilidad = new Chart(
            document.getElementById('graficoDisponibilidad'),
            {
                type: 'doughnut',

                data: {
                    labels: [
                        'Stock bajo',
                        'Con existencias',
                        'Agotados'
                    ],

                    datasets: [{
                        data: [
                            stockBajo,
                            conExistencias,
                            agotados
                        ],

                        backgroundColor: [
                            '#f59e0b',
                            '#2563eb',
                            '#dc2626'
                        ],

                        borderWidth: 2,
                        borderColor: '#ffffff'
                    }]
                },

                options: {
                    responsive: true,
                    maintainAspectRatio: false,

                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            }
        );

    } catch (error) {

        console.error('Error al generar los gráficos:', error);

    }

};

// =====================================================
// NAVEGACIÓN ENTRE SECCIONES
// =====================================================

// Obtener los enlaces del menú lateral
const enlacesMenu = document.querySelectorAll('.sidebar a');

// Obtener las secciones principales
const dashboard = document.getElementById('seccionDashboard');
const seccionProductos = document.getElementById('seccionProductos');
const seccionCategorias = document.getElementById('seccionCategorias');
const seccionProveedores = document.getElementById('seccionProveedores');
const seccionMovimientos = document.getElementById('seccionMovimientos');
// Recorrer los enlaces del menú
enlacesMenu.forEach((enlace) => {

    enlace.addEventListener('click', (evento) => {

        evento.preventDefault();

        const seccionSeleccionada = enlace.dataset.seccion;

        // Actualizar el enlace activo
        enlacesMenu.forEach((elemento) => {
            elemento.classList.remove('activo');
        });

        enlace.classList.add('activo');

        // Ocultar todas las secciones
        dashboard.classList.add('oculto');
        seccionProductos.classList.add('oculto');
        seccionCategorias.classList.add('oculto');
        seccionProveedores.classList.add('oculto');
        seccionMovimientos.classList.add('oculto');

        // Mostrar la sección seleccionada
        if (seccionSeleccionada === 'dashboard') {

            dashboard.classList.remove('oculto');

        } else if (seccionSeleccionada === 'productos') {

            seccionProductos.classList.remove('oculto');
            obtenerProductos();

        } else if (seccionSeleccionada === 'categorias') {

            seccionCategorias.classList.remove('oculto');
            obtenerCategoriasTabla();

        } else if (seccionSeleccionada === 'proveedores') {
            seccionProveedores.classList.remove('oculto');
            obtenerProveedores();

        } else if (seccionSeleccionada === 'movimientos') {
            seccionMovimientos.classList.remove('oculto');
            obtenerMovimientos();
            cargarProductosMovimiento();
        }

    });

});


// =====================================================
// PRODUCTOS CARGADOS PARA BÚSQUEDA Y FILTROS
// =====================================================

let productosCargados = [];


// =====================================================
// OBTENER Y MOSTRAR PRODUCTOS
// =====================================================

const obtenerProductos = async () => {

    try {

        document.getElementById('tablaProductos').innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 20px;">
                    Cargando productos...
                </td>
            </tr>
        `;

        const respuesta = await fetch('http://localhost:3000/api/productos');

        if (!respuesta.ok) {
            throw new Error('No se pudieron obtener los productos');
        }

        productosCargados = await respuesta.json();

        // Actualizar las opciones del filtro de categorías
        const filtroCategoria = document.getElementById('filtroCategoriaProductos');

        const categoriaSeleccionada = filtroCategoria.value;

        filtroCategoria.innerHTML = '<option value="">Todas las categorías</option>';

        const categoriasUnicas = new Map();

        productosCargados.forEach((producto) => {

            if (producto.id_categoria && producto.categoria) {
                categoriasUnicas.set(
                    producto.id_categoria,
                    producto.categoria
                );
            }

        });

        categoriasUnicas.forEach((nombre, id) => {

            const opcion = document.createElement('option');

            opcion.value = id;
            opcion.textContent = nombre;

            filtroCategoria.appendChild(opcion);

        });

        filtroCategoria.value = categoriaSeleccionada;

        // Mostrar productos aplicando los filtros
        aplicarFiltrosProductos();

    } catch (error) {

        console.error('Error al cargar los productos:', error);

    }

};


// =====================================================
// APLICAR BÚSQUEDA Y FILTROS
// =====================================================

const aplicarFiltrosProductos = () => {

    const busqueda = document
        .getElementById('buscarProducto')
        .value
        .trim()
        .toLowerCase();

    const categoria = document.getElementById('filtroCategoriaProductos').value;

    const disponibilidad = document.getElementById('filtroStockProductos').value;

    const productosFiltrados = productosCargados.filter((producto) => {

        const coincideNombre = producto.nombre.toLowerCase().includes(busqueda);

        const coincideCategoria =
            categoria === '' || String(producto.id_categoria) === categoria;

        let coincideStock = true;

        if (disponibilidad === 'bajo') {
            coincideStock = Number(producto.stock) > 0 &&
                Number(producto.stock) <= 5;
        }

        if (disponibilidad === 'disponible') {
            coincideStock = Number(producto.stock) > 0;
        }

        if (disponibilidad === 'agotado') {
            coincideStock = Number(producto.stock) === 0;
        }

        return coincideNombre && coincideCategoria && coincideStock;

    });

    // Mostrar resultados en la tabla
    const tabla = document.getElementById('tablaProductos');

    tabla.innerHTML = '';

    if (productosFiltrados.length === 0) {

        const mensaje = productosCargados.length === 0
            ? 'No hay productos registrados.'
            : 'No se encontraron productos.';

        tabla.innerHTML = `
        <tr>
            <td colspan="6" style="text-align: center; padding: 20px;">
                ${mensaje}
            </td>
        </tr>
    `;

        return;
    }

    productosFiltrados.forEach((producto) => {

        const fila = document.createElement('tr');


        const crearCelda = (valor) => {
            const celda = document.createElement('td');
            celda.textContent = valor;
            return celda;
        };

        fila.appendChild(crearCelda(producto.id));
        fila.appendChild(crearCelda(producto.nombre));

        fila.appendChild(crearCelda(
            Number(producto.precio).toLocaleString('es-MX', {
                style: 'currency',
                currency: 'MXN'
            })
        ));

        fila.appendChild(crearCelda(producto.stock));
        fila.appendChild(crearCelda(producto.categoria || 'Sin categoría'));

        // Crear botones
        const celdaAcciones = document.createElement('td');

        const botonEditar = document.createElement('button');
        botonEditar.className = 'btn-editar';
        botonEditar.dataset.id = producto.id;
        botonEditar.textContent = 'Editar';

        const botonEliminar = document.createElement('button');
        botonEliminar.className = 'btn-eliminar';
        botonEliminar.dataset.id = producto.id;
        botonEliminar.textContent = 'Eliminar';

        celdaAcciones.appendChild(botonEditar);
        celdaAcciones.appendChild(botonEliminar);

        fila.appendChild(celdaAcciones);


        tabla.appendChild(fila);

    });

};


// =====================================================
// EVENTOS DE BÚSQUEDA Y FILTROS
// =====================================================

document.getElementById('buscarProducto').addEventListener('input', aplicarFiltrosProductos);

document.getElementById('filtroCategoriaProductos').addEventListener('change', aplicarFiltrosProductos);

document.getElementById('filtroStockProductos').addEventListener('change', aplicarFiltrosProductos);


// =====================================================
// IDENTIFICAR PRODUCTO EN EDICIÓN
// =====================================================

let productoEditandoId = null;


// =====================================================
// ELIMINAR PRODUCTO
// =====================================================


const eliminarProducto = async (id) => {

    const confirmar = await confirmarEliminacion(
        '¿Estás seguro de que deseas eliminar este producto?'
    );

    if (!confirmar) {
        return;
    }

    try {

        const respuesta = await fetch(
            `http://localhost:3000/api/productos/${id}`,
            {
                method: 'DELETE'
            }
        );

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(
                resultado.mensaje || 'No se pudo eliminar el producto'
            );
        }

        mostrarNotificacion('Producto eliminado correctamente');

        obtenerProductos();
        obtenerResumen();

    } catch (error) {

        mostrarNotificacion(error.message);

    }

};



// =====================================================
// EVENTOS DE LA TABLA DE PRODUCTOS
// =====================================================

document.getElementById('tablaProductos').addEventListener('click', async (evento) => {

    const id = evento.target.dataset.id;

    // Eliminar producto
    if (evento.target.classList.contains('btn-eliminar')) {

        eliminarProducto(id);

    }

    // Editar producto
    if (evento.target.classList.contains('btn-editar')) {

        try {

            const respuesta = await fetch('http://localhost:3000/api/productos');

            if (!respuesta.ok) {
                throw new Error('No se pudieron obtener los productos');
            }

            const productos = await respuesta.json();

            const producto = productos.find(
                (elemento) => elemento.id === Number(id)
            );

            if (!producto) {
                throw new Error('No se encontró el producto');
            }

            productoEditandoId = producto.id;

            // Mostrar el formulario
            formularioProducto.classList.remove('oculto');

            // Cambiar el título
            formularioProducto.querySelector('h3').textContent =
                'Editar producto';

            // Cargar las categorías disponibles
            await obtenerCategorias();

            // Colocar los datos actuales en el formulario
            document.getElementById('nombreProducto').value = producto.nombre;
            document.getElementById('precioProducto').value = producto.precio;
            document.getElementById('stockProducto').value = producto.stock;
            document.getElementById('categoriaProducto').value =
                producto.id_categoria;

        } catch (error) {

            mostrarNotificacion(error.message);

        }

    }

});


// =====================================================
// OBTENER CATEGORÍAS PARA EL FORMULARIO DE PRODUCTOS
// =====================================================

const obtenerCategorias = async () => {

    try {

        const respuesta = await fetch('http://localhost:3000/api/categorias');

        if (!respuesta.ok) {
            throw new Error('No se pudieron obtener las categorías');
        }

        const categorias = await respuesta.json();

        const selector = document.getElementById('categoriaProducto');

        // Limpiar las opciones anteriores
        selector.innerHTML =
            '<option value="">Selecciona una categoría</option>';

        // Agregar las categorías al selector
        categorias.forEach((categoria) => {

            const opcion = document.createElement('option');

            opcion.value = categoria.id;
            opcion.textContent = categoria.nombre;

            selector.appendChild(opcion);

        });

    } catch (error) {

        console.error('Error al cargar las categorías:', error);

    }

};



// =====================================================
// OBTENER Y MOSTRAR PROVEEDORES
// =====================================================

const obtenerProveedores = async () => {

    try {
        document.getElementById('tablaProveedores').innerHTML = `
    <tr>
        <td colspan="6" style="text-align: center; padding: 20px;">
            Cargando proveedores...
        </td>
    </tr>
`;
        const respuesta = await fetch('http://localhost:3000/api/proveedores');

        if (!respuesta.ok) {
            throw new Error('No se pudieron obtener los proveedores');
        }

        const proveedores = await respuesta.json();

        const tabla = document.getElementById('tablaProveedores');
        tabla.innerHTML = '';

        // Comprobar si existen proveedores
        if (proveedores.length === 0) {

            tabla.innerHTML = `
        <tr>
            <td colspan="6" style="text-align: center; padding: 20px;">
                No hay proveedores registrados.
            </td>
        </tr>
    `;

            return;
        }

        proveedores.forEach((proveedor) => {

            const fila = document.createElement('tr');

            // Crear una celda segura
            const crearCelda = (valor) => {
                const celda = document.createElement('td');
                celda.textContent = valor;
                return celda;
            };

            // Agregar información del proveedor
            fila.appendChild(crearCelda(proveedor.id));
            fila.appendChild(crearCelda(proveedor.nombre));
            fila.appendChild(crearCelda(proveedor.telefono || 'Sin teléfono'));
            fila.appendChild(crearCelda(proveedor.correo || 'Sin correo'));
            fila.appendChild(crearCelda(proveedor.direccion || 'Sin dirección'));

            // Crear celda de acciones
            const celdaAcciones = document.createElement('td');

            const botonEditar = document.createElement('button');
            botonEditar.className = 'btnEditarProveedor';
            botonEditar.textContent = 'Editar';

            const botonEliminar = document.createElement('button');
            botonEliminar.className = 'btnEliminarProveedor';
            botonEliminar.textContent = 'Eliminar';

            celdaAcciones.appendChild(botonEditar);
            celdaAcciones.appendChild(botonEliminar);

            fila.appendChild(celdaAcciones);

            // Editar proveedor
            botonEditar.addEventListener('click', () => {
                editarProveedor(proveedor);
            });

            // Eliminar proveedor
            botonEliminar.addEventListener('click', () => {
                eliminarProveedor(proveedor.id);
            });

            tabla.appendChild(fila);

        });

    } catch (error) {
        console.error('Error al cargar los proveedores:', error);
    }
};


// =====================================================
// ELIMINAR PROVEEDOR
// =====================================================


const eliminarProveedor = async (id) => {

    const confirmar = await confirmarEliminacion(
        '¿Estás seguro de que deseas eliminar este proveedor?'
    );

    if (!confirmar) {
        return;
    }

    try {

        const respuesta = await fetch(
            `http://localhost:3000/api/proveedores/${id}`,
            {
                method: 'DELETE'
            }
        );

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(
                resultado.mensaje || 'No se pudo eliminar el proveedor'
            );
        }

        mostrarNotificacion('Proveedor eliminado correctamente');

        obtenerProveedores();
        obtenerResumen();

    } catch (error) {

        mostrarNotificacion(error.message);

    }

};



// =====================================================
// REGISTRAR Y EDITAR PROVEEDORES
// =====================================================

const btnNuevoProveedor = document.getElementById('btnNuevoProveedor');
const formularioProveedor = document.getElementById('formularioProveedor');
const formNuevoProveedor = document.getElementById('formNuevoProveedor');
const btnCancelarProveedor = document.getElementById('btnCancelarProveedor');

const botonGuardarProveedor = formNuevoProveedor.querySelector('button[type="submit"]');

let proveedorEditandoId = null;


// =====================================================
// ABRIR FORMULARIO PARA NUEVO PROVEEDOR
// =====================================================

btnNuevoProveedor.addEventListener('click', () => {

    proveedorEditandoId = null;

    formNuevoProveedor.reset();

    document.querySelector('#formularioProveedor h3').textContent =
        'Registrar nuevo proveedor';

    botonGuardarProveedor.textContent = 'Guardar proveedor';

    formularioProveedor.classList.remove('oculto');

    // Ocultar botón de nuevo proveedor
    btnNuevoProveedor.classList.add('oculto');

});


// =====================================================
// ABRIR FORMULARIO PARA EDITAR PROVEEDOR
// =====================================================

const editarProveedor = (proveedor) => {

    proveedorEditandoId = proveedor.id;

    document.getElementById('nombreProveedor').value = proveedor.nombre;
    document.getElementById('telefonoProveedor').value = proveedor.telefono || '';
    document.getElementById('correoProveedor').value = proveedor.correo || '';
    document.getElementById('direccionProveedor').value = proveedor.direccion || '';

    document.querySelector('#formularioProveedor h3').textContent =
        'Editar proveedor';

    botonGuardarProveedor.textContent = 'Actualizar proveedor';

    formularioProveedor.classList.remove('oculto');

    // Ocultar botón de nuevo proveedor
    btnNuevoProveedor.classList.add('oculto');

};


// =====================================================
// CANCELAR FORMULARIO DE PROVEEDORES
// =====================================================

btnCancelarProveedor.addEventListener('click', () => {

    proveedorEditandoId = null;

    formNuevoProveedor.reset();

    document.querySelector('#formularioProveedor h3').textContent =
        'Registrar nuevo proveedor';

    botonGuardarProveedor.textContent = 'Guardar proveedor';

    formularioProveedor.classList.add('oculto');

    // Mostrar nuevamente el botón
    btnNuevoProveedor.classList.remove('oculto');

});



// =====================================================
// REGISTRAR Y ACTUALIZAR PROVEEDORES
// =====================================================

formNuevoProveedor.addEventListener('submit', async (evento) => {

    evento.preventDefault();

    // Obtener los valores del formulario
    const nombre = document.getElementById('nombreProveedor').value.trim();
    const telefono = document.getElementById('telefonoProveedor').value.trim();
    const correo = document.getElementById('correoProveedor').value.trim();
    const direccion = document.getElementById('direccionProveedor').value.trim();

    // Limpiar errores anteriores
    const campos = [
        'nombreProveedor',
        'telefonoProveedor',
        'correoProveedor',
        'direccionProveedor'
    ];

    campos.forEach((id) => {
        document.getElementById(id).classList.remove('invalido');
    });

    const errores = [
        'errorNombreProveedor',
        'errorTelefonoProveedor',
        'errorCorreoProveedor',
        'errorDireccionProveedor'
    ];

    errores.forEach((id) => {
        document.getElementById(id).textContent = '';
    });

    let formularioValido = true;

    // Función para mostrar errores
    const mostrarError = (campo, mensaje, elementoError) => {
        document.getElementById(campo).classList.add('invalido');
        document.getElementById(elementoError).textContent = mensaje;
        formularioValido = false;
    };

    // Validar nombre
    if (nombre === '') {
        mostrarError(
            'nombreProveedor',
            'El nombre del proveedor es obligatorio.',
            'errorNombreProveedor'
        );
    }

    // Validar teléfono si fue proporcionado
    if (telefono !== '') {
        const telefonoLimpio = telefono.replace(/[\s()+-]/g, '');

        if (!/^\d{10}$/.test(telefonoLimpio)) {
            mostrarError(
                'telefonoProveedor',
                'Ingresa un teléfono válido de 10 dígitos.',
                'errorTelefonoProveedor'
            );
        }
    }

    // Validar correo si fue proporcionado
    if (correo !== '') {
        const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formatoCorreo.test(correo)) {
            mostrarError(
                'correoProveedor',
                'Ingresa un correo electrónico válido.',
                'errorCorreoProveedor'
            );
        }
    }

    // Detener el proceso si hay errores
    if (!formularioValido) {
        return;
    }

    // Preparar información del proveedor
    const proveedor = {
        nombre,
        telefono,
        correo,
        direccion
    };

    const editando = proveedorEditandoId !== null;

    const url = editando
        ? `http://localhost:3000/api/proveedores/${proveedorEditandoId}`
        : 'http://localhost:3000/api/proveedores';

    try {

        const respuesta = await fetch(url, {
            method: editando ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(proveedor)
        });

        if (!respuesta.ok) {
            throw new Error('No se pudo guardar el proveedor');
        }

        mostrarNotificacion(editando
            ? 'Proveedor actualizado correctamente'
            : 'Proveedor registrado correctamente'
        );

        proveedorEditandoId = null;

        formNuevoProveedor.reset();

        formularioProveedor.classList.add('oculto');

        // Mostrar nuevamente el botón de nuevo proveedor
        btnNuevoProveedor.classList.remove('oculto');

        document.querySelector('#formularioProveedor h3').textContent =
            'Registrar nuevo proveedor';

        botonGuardarProveedor.textContent = 'Guardar proveedor';

        obtenerProveedores();
        obtenerResumen();

    } catch (error) {
        console.error('Error al guardar proveedor:', error);
        mostrarNotificacion('Ocurrió un error al guardar el proveedor');
    }

});


// =====================================================
// LIMPIAR ERRORES AL CORREGIR LOS CAMPOS DE PROVEEDORES
// =====================================================

const camposProveedor = [
    { campo: 'nombreProveedor', error: 'errorNombreProveedor' },
    { campo: 'telefonoProveedor', error: 'errorTelefonoProveedor' },
    { campo: 'correoProveedor', error: 'errorCorreoProveedor' },
    { campo: 'direccionProveedor', error: 'errorDireccionProveedor' }
];

camposProveedor.forEach(({ campo, error }) => {

    const elemento = document.getElementById(campo);

    elemento.addEventListener('input', () => {
        elemento.classList.remove('invalido');
        document.getElementById(error).textContent = '';
    });

    elemento.addEventListener('change', () => {
        elemento.classList.remove('invalido');
        document.getElementById(error).textContent = '';
    });

});

// =====================================================
// OBTENER Y MOSTRAR MOVIMIENTOS
// =====================================================

const obtenerMovimientos = async () => {

    try {
        document.getElementById('tablaMovimientos').innerHTML = `
    <tr>
        <td colspan="6" style="text-align: center; padding: 20px;">
            Cargando movimientos...
        </td>
    </tr>
`;
        const respuesta = await fetch('http://localhost:3000/api/movimientos');

        if (!respuesta.ok) {
            throw new Error('No se pudieron obtener los movimientos');
        }

        const movimientos = await respuesta.json();

        const tabla = document.getElementById('tablaMovimientos');

        tabla.innerHTML = '';

        // Comprobar si existen movimientos
        if (movimientos.length === 0) {

            tabla.innerHTML = `
        <tr>
            <td colspan="6" style="text-align: center; padding: 20px;">
                No hay movimientos registrados.
            </td>
        </tr>
    `;

            return;
        }

        movimientos.forEach((movimiento) => {

            const fila = document.createElement('tr');

            // Crear una celda segura
            const crearCelda = (valor) => {
                const celda = document.createElement('td');
                celda.textContent = valor;
                return celda;
            };

            // Agregar información del movimiento
            fila.appendChild(crearCelda(movimiento.id));
            fila.appendChild(crearCelda(movimiento.producto));
            fila.appendChild(crearCelda(movimiento.tipo));
            fila.appendChild(crearCelda(movimiento.cantidad));

            // Formatear fecha
            fila.appendChild(crearCelda(
                new Date(movimiento.fecha).toLocaleString('es-MX')
            ));

            fila.appendChild(crearCelda(
                movimiento.observacion || 'Sin observación'
            ));

            tabla.appendChild(fila);

        });

    } catch (error) {

        console.error('Error al cargar los movimientos:', error);

    }

};

// =====================================================
// CARGAR PRODUCTOS EN EL SELECTOR DE MOVIMIENTOS
// =====================================================

const cargarProductosMovimiento = async () => {

    try {

        const respuesta = await fetch('http://localhost:3000/api/productos');

        if (!respuesta.ok) {
            throw new Error('No se pudieron obtener los productos');
        }

        const productos = await respuesta.json();

        const selector = document.getElementById('productoMovimiento');

        selector.innerHTML = '<option value="">Selecciona un producto</option>';

        productos.forEach((producto) => {

            const opcion = document.createElement('option');

            opcion.value = producto.id;
            opcion.textContent = producto.nombre;

            selector.appendChild(opcion);

        });

    } catch (error) {

        console.error('Error al cargar productos para movimientos:', error);

    }

};

// =====================================================
// ABRIR Y CANCELAR FORMULARIO DE MOVIMIENTOS
// =====================================================

const btnNuevoMovimiento = document.getElementById('btnNuevoMovimiento');
const formularioMovimiento = document.getElementById('formularioMovimiento');
const formNuevoMovimiento = document.getElementById('formNuevoMovimiento');
const btnCancelarMovimiento = document.getElementById('btnCancelarMovimiento');

// Abrir formulario
btnNuevoMovimiento.addEventListener('click', () => {

    formNuevoMovimiento.reset();

    formularioMovimiento.classList.remove('oculto');

    // Ocultar botón de nuevo movimiento
    btnNuevoMovimiento.classList.add('oculto');

    cargarProductosMovimiento();

});

// Cancelar formulario
btnCancelarMovimiento.addEventListener('click', () => {

    formNuevoMovimiento.reset();

    formularioMovimiento.classList.add('oculto');

    // Mostrar nuevamente el botón
    btnNuevoMovimiento.classList.remove('oculto');

});



// =====================================================
// REGISTRAR MOVIMIENTOS
// =====================================================

formNuevoMovimiento.addEventListener('submit', async (evento) => {

    evento.preventDefault();

    // Obtener los valores del formulario
    const productoTexto = document.getElementById('productoMovimiento').value;
    const tipo = document.getElementById('tipoMovimiento').value;
    const cantidadTexto = document.getElementById('cantidadMovimiento').value;
    const observacion = document.getElementById('observacionMovimiento').value.trim();

    const id_producto = Number(productoTexto);
    const cantidad = Number(cantidadTexto);

    // Limpiar errores anteriores
    const campos = [
        'productoMovimiento',
        'tipoMovimiento',
        'cantidadMovimiento',
        'observacionMovimiento'
    ];

    campos.forEach((id) => {
        document.getElementById(id).classList.remove('invalido');
    });

    const errores = [
        'errorProductoMovimiento',
        'errorTipoMovimiento',
        'errorCantidadMovimiento',
        'errorObservacionMovimiento'
    ];

    errores.forEach((id) => {
        document.getElementById(id).textContent = '';
    });

    let formularioValido = true;

    // Función para mostrar errores
    const mostrarError = (campo, mensaje, elementoError) => {
        document.getElementById(campo).classList.add('invalido');
        document.getElementById(elementoError).textContent = mensaje;
        formularioValido = false;
    };

    // Validar producto
    if (productoTexto === '' || !Number.isInteger(id_producto) || id_producto <= 0) {
        mostrarError(
            'productoMovimiento',
            'Selecciona un producto.',
            'errorProductoMovimiento'
        );
    }

    // Validar tipo de movimiento
    if (tipo !== 'entrada' && tipo !== 'salida') {
        mostrarError(
            'tipoMovimiento',
            'Selecciona entrada o salida.',
            'errorTipoMovimiento'
        );
    }

    // Validar cantidad
    if (
        cantidadTexto === '' ||
        !Number.isInteger(cantidad) ||
        cantidad <= 0
    ) {
        mostrarError(
            'cantidadMovimiento',
            'La cantidad debe ser un número entero mayor que cero.',
            'errorCantidadMovimiento'
        );
    }

    // Detener el proceso si hay errores
    if (!formularioValido) {
        return;
    }

    // Preparar el movimiento
    const movimiento = {
        id_producto,
        tipo,
        cantidad,
        observacion
    };

    try {

        const respuesta = await fetch('http://localhost:3000/api/movimientos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(movimiento)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.mensaje || 'No se pudo registrar el movimiento');
        }

        mostrarNotificacion(resultado.mensaje || 'Movimiento registrado correctamente');

        formNuevoMovimiento.reset();
        formularioMovimiento.classList.add('oculto');

        // Mostrar nuevamente el botón de nuevo movimiento
        btnNuevoMovimiento.classList.remove('oculto');

        // Actualizar la información del sistema
        obtenerMovimientos();
        obtenerProductos();
        obtenerResumen();

    } catch (error) {

        mostrarNotificacion(error.message);
        console.error('Error al registrar movimiento:', error);

    }

});


// =====================================================
// LIMPIAR ERRORES AL CORREGIR LOS CAMPOS DE MOVIMIENTOS
// =====================================================

const camposMovimiento = [
    { campo: 'productoMovimiento', error: 'errorProductoMovimiento' },
    { campo: 'tipoMovimiento', error: 'errorTipoMovimiento' },
    { campo: 'cantidadMovimiento', error: 'errorCantidadMovimiento' },
    { campo: 'observacionMovimiento', error: 'errorObservacionMovimiento' }
];

camposMovimiento.forEach(({ campo, error }) => {

    const elemento = document.getElementById(campo);

    elemento.addEventListener('input', () => {
        elemento.classList.remove('invalido');
        document.getElementById(error).textContent = '';
    });

    elemento.addEventListener('change', () => {
        elemento.classList.remove('invalido');
        document.getElementById(error).textContent = '';
    });

});

// =====================================================
// OBTENER CATEGORÍAS PARA LA TABLA
// =====================================================

const obtenerCategoriasTabla = async () => {

    try {
        document.getElementById('tablaCategorias').innerHTML = `
    <tr>
        <td colspan="4" style="text-align: center; padding: 20px;">
            Cargando categorías...
        </td>
    </tr>
`;
        const respuesta = await fetch('http://localhost:3000/api/categorias');

        if (!respuesta.ok) {
            throw new Error('No se pudieron obtener las categorías');
        }

        const categorias = await respuesta.json();

        const tabla = document.getElementById('tablaCategorias');

        // Limpiar la tabla
        tabla.innerHTML = '';

        // Comprobar si existen categorías
        if (categorias.length === 0) {

            tabla.innerHTML = `
        <tr>
            <td colspan="4" style="text-align: center; padding: 20px;">
                No hay categorías registradas.
            </td>
        </tr>
    `;

            return;
        }
        // Crear una fila por cada categoría
        categorias.forEach((categoria) => {

            const fila = document.createElement('tr');

            // Crear una celda segura
            const crearCelda = (valor) => {
                const celda = document.createElement('td');
                celda.textContent = valor;
                return celda;
            };

            // Agregar información de la categoría
            fila.appendChild(crearCelda(categoria.id));
            fila.appendChild(crearCelda(categoria.nombre));
            fila.appendChild(crearCelda(
                categoria.descripcion || 'Sin descripción'
            ));

            // Crear celda de acciones
            const celdaAcciones = document.createElement('td');

            const botonEditar = document.createElement('button');
            botonEditar.className = 'btn-editar';
            botonEditar.dataset.id = categoria.id;
            botonEditar.textContent = 'Editar';

            const botonEliminar = document.createElement('button');
            botonEliminar.className = 'btn-eliminar';
            botonEliminar.dataset.id = categoria.id;
            botonEliminar.textContent = 'Eliminar';

            celdaAcciones.appendChild(botonEditar);
            celdaAcciones.appendChild(botonEliminar);

            fila.appendChild(celdaAcciones);

            tabla.appendChild(fila);

        });

    } catch (error) {

        console.error('Error al cargar las categorías:', error);

    }

};


// =====================================================
// IDENTIFICAR CATEGORÍA EN EDICIÓN
// =====================================================

let categoriaEditandoId = null;


// =====================================================
// ELEMENTOS DEL FORMULARIO DE CATEGORÍAS
// =====================================================

const btnNuevaCategoria = document.getElementById('btnNuevaCategoria');
const btnCancelarCategoria = document.getElementById('btnCancelarCategoria');
const formularioCategoria = document.getElementById('formularioCategoria');
const formNuevaCategoria = document.getElementById('formNuevaCategoria');


// =====================================================
// ABRIR FORMULARIO DE NUEVA CATEGORÍA
// =====================================================

btnNuevaCategoria.addEventListener('click', () => {

    // Restablecer el modo de registro
    categoriaEditandoId = null;

    formNuevaCategoria.reset();

    formularioCategoria.querySelector('h3').textContent =
        'Registrar nueva categoría';

    formularioCategoria.classList.remove('oculto');

    // Ocultar botón de nueva categoría
    btnNuevaCategoria.classList.add('oculto');

});


// =====================================================
// CANCELAR FORMULARIO DE CATEGORÍAS
// =====================================================

btnCancelarCategoria.addEventListener('click', () => {

    formularioCategoria.classList.add('oculto');

    // Mostrar nuevamente el botón
    btnNuevaCategoria.classList.remove('oculto');

    formNuevaCategoria.reset();

    // Restablecer el modo de registro
    categoriaEditandoId = null;

    formularioCategoria.querySelector('h3').textContent =
        'Registrar nueva categoría';

});



// =====================================================
// REGISTRAR Y ACTUALIZAR CATEGORÍAS
// =====================================================

formNuevaCategoria.addEventListener('submit', async (evento) => {

    evento.preventDefault();

    // Obtener los valores
    const nombre = document.getElementById('nombreCategoria').value.trim();
    const descripcion = document.getElementById('descripcionCategoria').value.trim();

    // Limpiar errores anteriores
    document.getElementById('nombreCategoria').classList.remove('invalido');
    document.getElementById('descripcionCategoria').classList.remove('invalido');

    document.getElementById('errorNombreCategoria').textContent = '';
    document.getElementById('errorDescripcionCategoria').textContent = '';

    let formularioValido = true;

    // Validar nombre
    if (nombre === '') {
        document.getElementById('nombreCategoria').classList.add('invalido');
        document.getElementById('errorNombreCategoria').textContent =
            'El nombre de la categoría es obligatorio.';

        formularioValido = false;
    }

    // Validar longitud del nombre
    if (nombre.length > 100) {
        document.getElementById('nombreCategoria').classList.add('invalido');
        document.getElementById('errorNombreCategoria').textContent =
            'El nombre no puede superar los 100 caracteres.';

        formularioValido = false;
    }

    // Validar longitud de la descripción
    if (descripcion.length > 255) {
        document.getElementById('descripcionCategoria').classList.add('invalido');
        document.getElementById('errorDescripcionCategoria').textContent =
            'La descripción no puede superar los 255 caracteres.';

        formularioValido = false;
    }

    // Detener el proceso si hay errores
    if (!formularioValido) {
        return;
    }

    try {

        // Determinar si vamos a registrar o actualizar
        const metodo = categoriaEditandoId ? 'PUT' : 'POST';

        const url = categoriaEditandoId
            ? `http://localhost:3000/api/categorias/${categoriaEditandoId}`
            : 'http://localhost:3000/api/categorias';

        const respuesta = await fetch(url, {

            method: metodo,

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                nombre,
                descripcion
            })

        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(
                resultado.mensaje || 'No se pudo guardar la categoría'
            );
        }

        mostrarNotificacion(categoriaEditandoId
            ? 'Categoría actualizada correctamente'
            : 'Categoría registrada correctamente'
        );

        // Limpiar y cerrar el formulario
        formNuevaCategoria.reset();

        formularioCategoria.classList.add('oculto');

        // Mostrar nuevamente el botón de nueva categoría
        btnNuevaCategoria.classList.remove('oculto');

        formularioCategoria.querySelector('h3').textContent =
            'Registrar nueva categoría';

        // Restablecer el ID de edición
        categoriaEditandoId = null;

        // Actualizar la información
        obtenerCategoriasTabla();
        obtenerCategorias();
        obtenerResumen();

    } catch (error) {

        mostrarNotificacion(error.message);

    }

});


// =====================================================
// LIMPIAR ERRORES AL CORREGIR LOS CAMPOS DE CATEGORÍAS
// =====================================================

const camposCategoria = [
    { campo: 'nombreCategoria', error: 'errorNombreCategoria' },
    { campo: 'descripcionCategoria', error: 'errorDescripcionCategoria' }
];

camposCategoria.forEach(({ campo, error }) => {

    const elemento = document.getElementById(campo);

    elemento.addEventListener('input', () => {
        elemento.classList.remove('invalido');
        document.getElementById(error).textContent = '';
    });

    elemento.addEventListener('change', () => {
        elemento.classList.remove('invalido');
        document.getElementById(error).textContent = '';
    });

});

// =====================================================
// ELIMINAR CATEGORÍA
// =====================================================


const eliminarCategoria = async (id) => {

    const confirmar = await confirmarEliminacion(
        '¿Estás seguro de que deseas eliminar esta categoría?'
    );

    if (!confirmar) {
        return;
    }

    try {

        const respuesta = await fetch(
            `http://localhost:3000/api/categorias/${id}`,
            {
                method: 'DELETE'
            }
        );

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(
                resultado.mensaje || 'No se pudo eliminar la categoría'
            );
        }

        mostrarNotificacion('Categoría eliminada correctamente');

        obtenerCategoriasTabla();
        obtenerCategorias();
        obtenerResumen();

    } catch (error) {

        mostrarNotificacion(error.message);

    }

};



// =====================================================
// EVENTOS DE LA TABLA DE CATEGORÍAS
// =====================================================

document.getElementById('tablaCategorias').addEventListener('click', async (evento) => {

    const id = evento.target.dataset.id;

    // Eliminar categoría
    if (evento.target.classList.contains('btn-eliminar')) {

        eliminarCategoria(id);

    }

    // Editar categoría
    if (evento.target.classList.contains('btn-editar')) {

        try {

            const respuesta = await fetch('http://localhost:3000/api/categorias');

            if (!respuesta.ok) {
                throw new Error('No se pudieron obtener las categorías');
            }

            const categorias = await respuesta.json();

            const categoria = categorias.find(
                (elemento) => elemento.id == id
            );

            if (!categoria) {
                throw new Error('No se encontró la categoría');
            }

            // Guardar el ID de la categoría
            categoriaEditandoId = categoria.id;

            // Mostrar el formulario
            formularioCategoria.classList.remove('oculto');

            // Cambiar el título
            formularioCategoria.querySelector('h3').textContent =
                'Editar categoría';

            // Cargar los datos actuales
            document.getElementById('nombreCategoria').value =
                categoria.nombre;

            document.getElementById('descripcionCategoria').value =
                categoria.descripcion || '';

        } catch (error) {

            mostrarNotificacion(error.message);

        }

    }

});


// =====================================================
// ELEMENTOS DEL FORMULARIO DE PRODUCTOS
// =====================================================

const formularioProducto = document.getElementById('formularioProducto');
const btnNuevoProducto = document.getElementById('btnNuevoProducto');
const btnCancelarProducto = document.getElementById('btnCancelarProducto');
const formNuevoProducto = document.getElementById('formNuevoProducto');


// =====================================================
// ABRIR FORMULARIO DE NUEVO PRODUCTO
// =====================================================

btnNuevoProducto.addEventListener('click', () => {

    // Restablecer el modo de registro
    productoEditandoId = null;

    formNuevoProducto.reset();

    formularioProducto.querySelector('h3').textContent =
        'Registrar nuevo producto';

    formularioProducto.classList.remove('oculto');

    // Ocultar botón de nuevo producto
    btnNuevoProducto.classList.add('oculto');

    // Cargar las categorías disponibles
    obtenerCategorias();

});


// =====================================================
// CANCELAR FORMULARIO DE PRODUCTOS
// =====================================================

btnCancelarProducto.addEventListener('click', () => {

    formularioProducto.classList.add('oculto');

    // Mostrar nuevamente el botón
    btnNuevoProducto.classList.remove('oculto');

    formNuevoProducto.reset();

    // Restablecer el modo de registro
    productoEditandoId = null;

    formularioProducto.querySelector('h3').textContent =
        'Registrar nuevo producto';

});


// =====================================================
// REGISTRAR Y ACTUALIZAR PRODUCTOS
// =====================================================

formNuevoProducto.addEventListener('submit', async (evento) => {

    evento.preventDefault();

    // Obtener los valores del formulario
    const nombre = document.getElementById('nombreProducto').value.trim();
    const precioTexto = document.getElementById('precioProducto').value;
    const stockTexto = document.getElementById('stockProducto').value;
    const categoriaTexto = document.getElementById('categoriaProducto').value;

    const precio = Number(precioTexto);
    const stock = Number(stockTexto);
    const id_categoria = Number(categoriaTexto);

    // Limpiar mensajes y estilos de errores anteriores
    const campos = [
        'nombreProducto',
        'precioProducto',
        'stockProducto',
        'categoriaProducto'
    ];

    campos.forEach((id) => {
        document.getElementById(id).classList.remove('invalido');
    });

    const errores = [
        'errorNombreProducto',
        'errorPrecioProducto',
        'errorStockProducto',
        'errorCategoriaProducto'
    ];

    errores.forEach((id) => {
        document.getElementById(id).textContent = '';
    });

    let formularioValido = true;

    // Función para mostrar errores en cada campo
    const mostrarError = (campo, mensaje, elementoError) => {
        document.getElementById(campo).classList.add('invalido');
        document.getElementById(elementoError).textContent = mensaje;
        formularioValido = false;
    };

    // Validar nombre
    if (nombre === '') {
        mostrarError('nombreProducto', 'El nombre es obligatorio.', 'errorNombreProducto');
    }

    // Validar precio
    if (precioTexto === '' || !Number.isFinite(precio) || precio <= 0) {
        mostrarError('precioProducto', 'Ingresa un precio mayor que cero.', 'errorPrecioProducto');
    }

    // Validar stock
    if (
        stockTexto === '' ||
        !Number.isInteger(stock) ||
        stock < 0
    ) {
        mostrarError('stockProducto', 'El stock debe ser un número entero igual o mayor que cero.', 'errorStockProducto');
    }

    // Validar categoría
    if (categoriaTexto === '' || !Number.isInteger(id_categoria) || id_categoria <= 0) {
        mostrarError('categoriaProducto', 'Selecciona una categoría válida.', 'errorCategoriaProducto');
    }

    // Detener el proceso si existen errores
    if (!formularioValido) {
        return;
    }

    try {

        const editando = productoEditandoId !== null;

        const url = editando
            ? `http://localhost:3000/api/productos/${productoEditandoId}`
            : 'http://localhost:3000/api/productos';

        const metodo = editando ? 'PUT' : 'POST';

        const respuesta = await fetch(url, {
            method: metodo,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nombre,
                precio,
                stock,
                id_categoria
            })
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.mensaje || 'No se pudo guardar el producto');
        }

        mostrarNotificacion(editando
            ? '¡Producto actualizado correctamente!'
            : '¡Producto registrado correctamente!'
        );

        formNuevoProducto.reset();
        formularioProducto.classList.add('oculto');

        // Mostrar nuevamente el botón de nuevo producto
        btnNuevoProducto.classList.remove('oculto');

        formularioProducto.querySelector('h3').textContent =
            'Registrar nuevo producto';

        productoEditandoId = null;

        obtenerProductos();
        obtenerResumen();

    } catch (error) {
        mostrarNotificacion(error.message);
    }

});


// =====================================================
// LIMPIAR ERRORES AL CORREGIR LOS CAMPOS
// =====================================================

const camposProducto = [
    { campo: 'nombreProducto', error: 'errorNombreProducto' },
    { campo: 'precioProducto', error: 'errorPrecioProducto' },
    { campo: 'stockProducto', error: 'errorStockProducto' },
    { campo: 'categoriaProducto', error: 'errorCategoriaProducto' }
];

camposProducto.forEach(({ campo, error }) => {

    const elemento = document.getElementById(campo);

    elemento.addEventListener('input', () => {
        elemento.classList.remove('invalido');
        document.getElementById(error).textContent = '';
    });

    elemento.addEventListener('change', () => {
        elemento.classList.remove('invalido');
        document.getElementById(error).textContent = '';
    });

});

// =====================================================
// EXPORTAR INVENTARIO A EXCEL
// =====================================================

const btnExportarExcel = document.getElementById('btnExportarExcel');

btnExportarExcel.addEventListener('click', async () => {

    try {

        // Obtener los productos directamente del backend
        const respuesta = await fetch('http://localhost:3000/api/productos');

        if (!respuesta.ok) {
            throw new Error('No se pudieron obtener los productos');
        }

        const productos = await respuesta.json();

        // Comprobar que existan productos
        if (productos.length === 0) {
            mostrarNotificacion('No hay productos para exportar');
            return;
        }

        // Preparar los datos para Excel
        const datosExcel = productos.map(producto => ({

            'ID': producto.id,
            'Nombre del producto': producto.nombre,
            'Precio': Number(producto.precio),
            'Existencias': Number(producto.stock),
            'Categoría': producto.categoria || 'Sin categoría',
            'Valor total': Number(producto.precio) * Number(producto.stock)

        }));

        // Crear la hoja de Excel
        const hoja = XLSX.utils.json_to_sheet(datosExcel);

        // Ajustar el ancho de las columnas
        hoja['!cols'] = [
            { wch: 10 },
            { wch: 25 },
            { wch: 15 },
            { wch: 15 },
            { wch: 20 },
            { wch: 18 }
        ];

        // Crear el libro de Excel
        const libro = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(libro, hoja, 'Inventario');

        // Descargar el archivo
        XLSX.writeFile(libro, 'reporte_inventario.xlsx');

        mostrarNotificacion('Reporte de inventario exportado correctamente');

    } catch (error) {

        console.error('Error al exportar:', error);
        mostrarNotificacion('No se pudo exportar el inventario');

    }

});

// =====================================================
// EJECUTAR FUNCIONES AL ABRIR LA PÁGINA
// =====================================================

// Cargar los indicadores del dashboard
obtenerResumen();
