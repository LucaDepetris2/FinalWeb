// Array inicial de productos VACÍO
let productos = [];

// Referencias al DOM
const form = document.getElementById('productForm');
const tableBody = document.getElementById('productTableBody');

// Función para renderizar la tabla
function renderTable() {
    tableBody.innerHTML = ""; // Limpiar tabla antes de pintar

    productos.forEach(producto => {
        const row = document.createElement('tr');

        // La tabla muestra todos los campos menos el ID
        row.innerHTML = `
            <td><img src="${producto.imagen}" width="50" alt="img"></td>
            <td>${producto.nombre}</td>
            <td>${producto.marca}</td>
            <td>${producto.descripcion}</td>
            <td>$${producto.precio}</td>
            <td>
                <button class="btn-delete" onclick="eliminarProducto(${producto.id})">
                    <i class="fa fa-trash"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Función para agregar producto
form.addEventListener('submit', function (e) {
    e.preventDefault(); // Evita que se recargue la página

    // Obtener valores del formulario
    const nuevoProducto = {
        id: Date.now(), // Usamos la fecha como ID único temporal
        nombre: document.getElementById('nombre').value,
        marca: document.getElementById('marca').value,
        descripcion: document.getElementById('descripcion').value,
        precio: document.getElementById('precio').value,
        imagen: document.getElementById('imagen').value
    };

    // Agregar al array y actualizar la tabla visualmente
    productos.push(nuevoProducto);
    renderTable();

    // Limpiar el formulario y avisar
    form.reset();
    alert("Producto agregado correctamente");
});

// Función para eliminar producto
window.eliminarProducto = function (id) {
    if (confirm("¿Estás seguro de eliminar este producto?")) {
        // Filtra el array dejando solo los que NO tengan ese ID
        productos = productos.filter(p => p.id !== id);
        renderTable();
    }
};

// Cargar la tabla
renderTable();