class Carrito {
    constructor() {
        this.productos = [];
    }

    agregarProducto(id) {
        const producto = productos.getProducto(id);
        this.productos.push(producto);
        console.log("Se agregó al Carrito el Producto #" + producto.id);
    }

    eliminarProducto(id) {
        let pos = 0;

        for (const producto of this.productos) {
            if (producto.id == id) {                
                this.productos.splice(pos, 1);
                console.log("Se eliminó del Carrito el Producto: #" + id);
            }
            
            pos++;
        }
    }

    vaciarCarrito() {
        this.productos = [];
        console.log("Se vació el Carrito!");
    }

    total() {
        return this.productos.length;
    }

    suma() {
        let total = 0

        for (const producto of this.productos) {
            total += producto.precio;
        }

        return total;
    }

    listarProductos() {
        let salida = "";

        if (this.total() == 0) {
            salida = "No se encontraron Productos en el Carrito!";
        } else {
            salida = "Carrito:\n\n";
    
            for (const producto of this.productos) {
                salida += "#" + producto.id + " - " + producto.nombre + " $" + producto.precio + "\n";
            }
        }

        alert(salida);
    }

    getCarrito() {
        return this.productos;
    }

    generarPedido() {
        let salida = "";

        if (this.total() == 0) {
            salida = "No se encontraron Productos en el Carrito!";
        } else {
            salida = "Carrito:\n\n";
    
            for (const producto of this.productos) {
                salida += "#" + producto.id + " - " + producto.nombre + " $" + producto.precio + "\n";
            }

            salida += "\nTotal a Pagar: $" + this.suma();
        }

        alert(salida);
    }
}