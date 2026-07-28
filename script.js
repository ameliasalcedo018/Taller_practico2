// Obtener elementos del DOM
const contadorCarrito = document.getElementById('contador-carrito');
const botonesAgregar = document.querySelectorAll('.agregar-carrito');

// Cargar carrito guardado en localStorage
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// Actualizar contador al cargar la página
actualizarContador();

// Función para agregar producto al carrito
botonesAgregar.forEach(boton => {
    boton.addEventListener('click', () => {
        const nombre = boton.dataset.nombre;
        const precio = parseFloat(boton.dataset.precio);

        // Verificar si el producto ya está en el carrito
        const productoExistente = carrito.find(item => item.nombre === nombre);
        
        if(productoExistente){
            productoExistente.cantidad++;
        }else{
            carrito.push({
                nombre: nombre,
                precio: precio,
                cantidad: 1
            });
        }

        // Guardar y actualizar
        guardarCarrito();
        actualizarContador();

        // Mensaje de confirmación
        alert(`${nombre} agregado al carrito `);
    });
});

// Guardar carrito en localStorage
function guardarCarrito(){
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Actualizar número del contador
function actualizarContador(){
    const totalProductos = carrito.reduce((suma, item) => suma + item.cantidad, 0);
    if(contadorCarrito){
        contadorCarrito.textContent = totalProductos;
    }
}

const botonVaciar = document.querySelector('.boton-vaciar');

if (botonVaciar) {
    botonVaciar.addEventListener('click', () => {
        if (confirm('¿Seguro que quieres borrar todos los productos?')) {
            carrito = [];
            guardarCarrito();
            actualizarContador();
            alert('Carrito vaciado');
        }
    });
}