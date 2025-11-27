// --- main.js COMPLETO: Carrito (Array), Modal, Hover, Filtro y Contacto ---

// ==========================================
// 1. LÓGICA DE TIENDA Y CESTA (Funciones Globales)
// ==========================================

// ⚠️ MODIFICACIÓN CLAVE: Usamos un array para almacenar los productos y sus precios
let cesta = []; 

// Función auxiliar para obtener el precio de un producto 
function obtenerPrecio(nombreProducto) {
    // Mapa de precios que DEBE COINCIDIR con los nombres pasados en los onclick
    const precios = {
        // Productos ya existentes de productos.html
        'Zanahorias Baby': 2.00,
        'Huevos de Campo': 5.00,
        'Lechuga Hidropónica': 1.50,
        'Tomates Cherry Orgánicos': 3.50,
        'Miel Pura de Abeto': 15.00,
        'Plátanos de Seda': 1.80,
        'Papas Nativas Andinas': 4.00,
        'Queso Fresco de Cabra': 8.50,
        'Maíz Morado Peruano': 2.50,
        'Mango Haden Orgánico': 3.00,
        'Ají Amarillo Fresco': 1.50,
        'Palta Fuerte Gigante': 5.50,
        'Cacao en Polvo Puro': 9.00,
        
        // ⚠️ PRODUCTOS AÑADIDOS DESDE index.html ⚠️
        'Manzanas Gala Bio': 4.50,
        'Palta Hass Premium': 6.00,
        'Miel de Abeja Pura': 12.00
    };
    return precios[nombreProducto] || 0; 
}


// Función para Añadir al Carrito (MODIFICADA para usar el array 'cesta')
function agregarAlCarrito(nombreProducto) {
    const precio = obtenerPrecio(nombreProducto);
    
    // 1. Añade el producto como un objeto al array de la cesta
    cesta.push({ nombre: nombreProducto, precio: precio });
    
    // 2. Actualiza el contador visual
    const badge = document.getElementById('carrito-contador');
    if(badge) {
        badge.innerText = cesta.length;
        badge.style.display = 'inline-block';
        // Animación simple para notificar el cambio
        badge.style.transform = "scale(1.2)";
        // Nota: Asegúrate de que tu CSS maneje el translate correctamente si quieres esta animación
        setTimeout(() => badge.style.transform = "scale(1)", 200); 
    }

    alert(`✅ ¡${nombreProducto} ($${precio.toFixed(2)}) añadido a tu cesta! \nTotal artículos: ${cesta.length}`);
}


// ⚠️ NUEVA FUNCIÓN: Muestra los contenidos de la cesta en el modal
function mostrarCesta() {
    const modalBody = document.getElementById('cesta-modal-body');
    const modalTotal = document.getElementById('cesta-total');
    let listaHTML = '';
    let totalCesta = 0;

    if (cesta.length === 0) {
        listaHTML = '<p class="text-center text-muted fst-italic py-3">Tu cesta está vacía. ¡Añade productos!</p>';
        totalCesta = 0;
    } else {
        // Genera la lista de productos
        cesta.forEach((item, index) => {
            totalCesta += item.precio;
            listaHTML += `
                <li class="list-group-item d-flex justify-content-between align-items-center">
                    <span class="text-dark">${item.nombre}</span>
                    <span class="badge bg-success text-white fw-bold">$${item.precio.toFixed(2)}</span>
                    <button class="btn btn-sm btn-outline-danger ms-2" onclick="eliminarDeCesta(${index})"><i class="bi bi-x-lg"></i></button>
                </li>
            `;
        });
        listaHTML = `<ul class="list-group list-group-flush">${listaHTML}</ul>`;
    }

    modalBody.innerHTML = listaHTML;
    modalTotal.innerText = `$${totalCesta.toFixed(2)}`;

    // Muestra el modal
    const cestaModal = new bootstrap.Modal(document.getElementById('cestaModal'));
    cestaModal.show();
}

// ⚠️ NUEVA FUNCIÓN: Elimina un producto de la cesta
function eliminarDeCesta(index) {
    cesta.splice(index, 1); // Elimina 1 elemento en la posición 'index'
    
    // Actualiza el contador visual
    const badge = document.getElementById('carrito-contador');
    if(badge) {
        badge.innerText = cesta.length;
        badge.style.display = cesta.length > 0 ? 'inline-block' : 'none';
    }
    
    mostrarCesta(); // Vuelve a renderizar la lista en el modal
}


// Función para Ver Detalles (Usada en productos.html)
function verDetalles(nombre, precio, descripcion, imagenSrc) {
    document.getElementById('modalTitulo').innerText = nombre;
    // Si el precio viene de HTML como texto, lo usamos directamente.
    document.getElementById('modalPrecio').innerText = precio; 
    document.getElementById('modalDescripcion').innerText = descripcion;
    document.getElementById('modalImagen').src = imagenSrc;

    // Inicializa y muestra el modal de Bootstrap
    var myModal = new bootstrap.Modal(document.getElementById('detalleProductoModal'));
    myModal.show();
}


// Función para Filtrar Productos (Usada en productos.html)
function filterProducts(category, clickedButton) {
    // 1. Obtener todos los contenedores de productos
    const allProducts = document.querySelectorAll('.product-item');
    
    // 2. Iterar y Ocultar/Mostrar
    allProducts.forEach(product => {
        const productCategory = product.getAttribute('data-category');
        
        // Muestra si la categoría es 'Todo' o si coincide con la categoría del producto
        if (category === 'Todo' || productCategory === category) {
            product.style.display = 'block'; // Muestra el producto
        } else {
            product.style.display = 'none'; // Oculta el producto
        }
    });
    
    // 3. Manejar la clase 'active' de los botones
    const buttons = document.querySelectorAll('#filter-buttons .btn');
    buttons.forEach(button => {
        button.classList.remove('active');
    });
    // Resalta el botón que fue clickeado (si existe)
    if (clickedButton) {
        clickedButton.classList.add('active');
    }
}


// ==========================================
// 2. LÓGICA DE CONTACTO (Usada en contacto.html)
// ==========================================

function handleSubmit(event) {
    // 1. Previene el envío del formulario, evitando la recarga de la página.
    event.preventDefault(); 

    const form = document.getElementById('contactForm');
    
    // 1.1. Simular Validación de Bootstrap para verificar campos requeridos
    if (!form.checkValidity()) {
        event.stopPropagation();
        form.classList.add('was-validated');
        // Si la validación falla (algún campo requerido está vacío), detenemos la función.
        return; 
    }
    
    // 2. Simular el envío exitoso
    console.log("Formulario de Contacto enviado con éxito (simulado).");
    
    // 3. Crear el mensaje de éxito (Alerta de Bootstrap)
    const alertHTML = `
        <div class="alert alert-success alert-dismissible fade show" role="alert">
            <strong>¡Mensaje Enviado!</strong> Hemos recibido tu consulta y te responderemos pronto.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;

    // 4. Insertar la alerta en el contenedor
    const alertContainer = document.getElementById('alert-container');
    if (alertContainer) {
        alertContainer.innerHTML = alertHTML;
        // Scroll automático a la alerta para que sea visible
        alertContainer.scrollIntoView({ behavior: 'smooth' }); 
    }

    // 5. Limpiar el formulario
    form.reset();
    form.classList.remove('was-validated'); // Quita las clases de validación

    // 6. Opcional: Ocultar la alerta automáticamente después de unos segundos
    setTimeout(() => {
        if(alertContainer) {
            alertContainer.innerHTML = ''; // Limpia el contenedor después de 5 segundos
        }
    }, 5000); 
}


// ==========================================
// 3. EFECTOS VISUALES Y HOVER
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // ⚠️ INICIA EL FILTRO 'TODO' AL CARGAR LA PÁGINA (Solo para productos.html)
    if(document.body.contains(document.getElementById('filter-buttons'))) {
        // Ejecuta el filtro para asegurar que todos se muestren al cargar
        filterProducts('Todo', document.querySelector('[data-filter="Todo"]'));
    }

    // 1. Selección de todas las tarjetas de productos
    const tarjetas = document.querySelectorAll('.product-card');

    // 2. Lógica para resaltar al poner el puntero
    tarjetas.forEach(card => {
        
        // Cuando el mouse ENTRA en el cuadro
        card.addEventListener('mouseenter', () => {
            card.classList.add('resaltado-js'); 
            const btn = card.querySelector('.btn');
            if(btn) {
                // Guardamos el texto original para poder restaurarlo
                if(!btn.getAttribute('data-original-text')) {
                    btn.setAttribute('data-original-text', btn.innerText);
                }
                btn.innerText = "¡Lo quiero!"; 
            }
        });

        // Cuando el mouse SALE del cuadro
        card.addEventListener('mouseleave', () => {
            card.classList.remove('resaltado-js'); 
            // Restauramos el texto original del botón
            const btn = card.querySelector('.btn');
            if(btn && btn.getAttribute('data-original-text')) {
                btn.innerText = btn.getAttribute('data-original-text');
            }
        });
    });

    console.log("Sistema BioVida activado 🌿");
});