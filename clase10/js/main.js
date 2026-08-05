const productos = new Producto(); // Declarar una nueva instancia de la clase producto
const carrito = new Carrito(); // Declaro mi instancia Carrito de Compras

// Agregar Productos
productos.agregar();
productos.agregar();

// Listar Productos
productos.listarProductos();

// Buscar un Producto por ID
/* const productoBuscado = productos.getProducto(3);
alert("#" + productoBuscado.id + " - " + productoBuscado.nombre + " $" + productoBuscado.precio); */

// Editar Productos
//poductos.editar(1, "McNifica", 24000);
productos.editar(3, "Sundae", 90000);

// Listar Productos
productos.listarProductos();

// Eliminar Productos
//productos.eliminar(3);
//productos.eliminar(2);

// Listar Productos
//productos.listarProductos();


// Carrito
// Agregar Productos al Carrito
carrito.agregarProducto(1);
carrito.agregarProducto(3);
carrito.agregarProducto(2);
carrito.agregarProducto(2);
// Listar Productos del Carrito
carrito.listarProductos();
// Vaciar el Carrito
//carrito.vaciarCarrito();
// Listar Productos del Carrito
//carrito.listarProductos();
// Eliminar el Producto
carrito.eliminarProducto(3);
// Listar Productos del Carrito
carrito.listarProductos();
// Generar el Pedido
carrito.generarPedido();






// Ejemplo
/* const slug = "gaseosa-cola-coca-cola-zero-225-lts-393964/p";
console.log(slug);
const arraySlug = slug.split("-");
console.log(arraySlug);
const id = arraySlug.pop();
console.log(id); */





