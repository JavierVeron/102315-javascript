class Producto {
    constructor() {
        this.items = [
            {id:1, nombre:"Hamburguesa", precio:6000},
            {id:2, nombre:"Hamburguesa con Queso", precio:8000},
            {id:3, nombre:"McFiesta", precio:10000}
        ]; // Array de Productos
    }

    agregar() {
        let id = this.items.length + 1;
        let nombre = prompt("Ingrese el Nombre del Producto:");

        if (nombre) {
            let precio = Number(prompt("Ingrese el Precio del Producto:"));
            const producto = {id, nombre, precio};
            this.items.push(producto);
            console.log("Se agregó correctamente el Producto #" + id);   
        }
    }

    editar(id, nombre, precio) {
        let idProducto = id - 1;
        this.items.splice(idProducto, 1, {id, nombre, precio});
        console.log("Se editó correctamente el Producto #" + id); 
    }

    eliminar(id) {
        let pos = 0;

        for (const producto of this.items) {
            if (producto.id == id) {
                this.items.splice(pos, 1);
                console.log("Se eliminó el Producto: #" + id);
            }
            
            pos++;
        }
    }

    listarProductos() {
        let salida = "Productos:\n\n";

        for (const producto of this.items) {
            salida += "#" + producto.id + " - " + producto.nombre + " $" + producto.precio + "\n";
        }

        alert(salida);
    }

    getProducto(id) {
        let pos = 0;

        for (const producto of this.items) {
            if (producto.id == id) {
                return producto;
            }
            
            pos++;
        }
    }

    getProductos() {
        return this.items;
    }
}