function eliminarProducto(event) {
    const index = Number(event.currentTarget.dataset.index);
    let carrito = [];

    try {
        carrito = JSON.parse(localStorage.getItem('carritoSeleccionado') || '[]');
    } catch (error) {
        carrito = [];
    }

    if (!Array.isArray(carrito)) {
        carrito = [];
    }

    carrito.splice(index, 1);
    localStorage.setItem('carritoSeleccionado', JSON.stringify(carrito));
    cargarCarrito();
}

function cargarCarrito() {
    const contenedor = document.getElementById('carritoProductos');
    if (!contenedor) return;

    let carrito = [];

    try {
        carrito = JSON.parse(localStorage.getItem('carritoSeleccionado') || '[]');
    } catch (error) {
        carrito = [];
    }

    if (!Array.isArray(carrito) || carrito.length === 0) {
        contenedor.innerHTML = '<p>No hay productos seleccionados.</p>';
        return;
    }

    const total = carrito.reduce((sum, item) => sum + Number(item.precio || 0), 0);

    contenedor.innerHTML = `
        <p class="total">Total: $${total.toLocaleString('es-MX')}</p>
        ${carrito.map((item, index) => `
            <div class="item-carrito">
                <img src="${item.imagen}" alt="${item.nombre}">
                <div>
                    <h3>${item.nombre}</h3>
                    <p><strong>$${Number(item.precio).toLocaleString('es-MX')}</strong></p>
                    <button class="btn-eliminar" data-index="${index}" type="button">Eliminar</button>
                </div>
            </div>
        `).join('')}
        <button class="btn-carrito-final" type="button" disabled>Comprar</button>
    `;

    contenedor.querySelectorAll('.btn-eliminar').forEach((boton) => {
        boton.addEventListener('click', eliminarProducto);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    cargarCarrito();
});
