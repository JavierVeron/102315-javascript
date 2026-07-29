const obtenerProductos = () => {
    const productos = [
        [1, "Gulosa", "Doble carne, doble cheddar, huevo frito, aros de cebolla y bacon ahumado", 12000],
        [2, "Roger", "Doble carne, queso dambo, Weiss BBQ, cebolla crispy, bacon ahumado y pepinos agridulces", 14000],
        [3, "Bacon cheese", "Carne, bacon y cheddar", 16000],
        [4, "Mexicana", "Carne, cheddar, guacamole, red barbecue, white barbecue nachos y pollo tempura", 18000]
    ];

    return productos;
}

const agregarProductosAlCarrito = (productos) => {
    const carrito = [];

    // Opción #1 => Recorrer productos con un Confirm
    /* for (const item of productos) {
        let mensaje = "Desea agregar el Producto #" + item[0] + ":\n" + item[1] + " x $" + item[3] + "?";
        let pregunta = confirm(mensaje);

        if (pregunta) {
            carrito.push(item);
            console.log("Se agregó el Producto #" + item[0] + " al Carrito!");
        }
    } */

    // Opción #2 => Mostramos un solo prompt e ingresamos varios productos separados por coma (muestra 1 sola vez)
    /* let salidaProductos = "Ingrese los ID de Productos separados por coma:\n\n";

    for (const item of productos) {
        salidaProductos += "#" + item[0] + " - " + item[1] + " x $" + item[3] + "\n";
    }

    let productosSeleccionados = prompt(salidaProductos);

    if (productosSeleccionados) {
        productosSeleccionados = productosSeleccionados.split(",");
        
        for (const item of productosSeleccionados) {
            if (item <= productos.length) {
                carrito.push(productos[item.trim() - 1]);
            }
        }
    } */

    // Opción #3 => Mostrarmos con un While un prompt para seleccionar productos y pulsamos cancelar para salir
    /* let cancelar = false;

    while (!cancelar) {
        for (const item of productos) {
            let mensaje = "Desea agregar el Producto #" + item[0] + ":\n" + item[1] + " x $" + item[3] + "?";
            let pregunta = confirm(mensaje);

            if (pregunta) {
                carrito.push(item);
                console.log("Se agregó el Producto #" + item[0] + " al Carrito!");
            }
        }

        let pregunta2 = confirm("Desea agregar más Productos?");

        if (!pregunta2) {
            cancelar = true;
        }
    } */

    // Opción #4 => Mostrarmos indefinidamente un prompt para seleccionar productos y pulsamos cancelar para salir
    let salidaProductos = "Ingrese los ID de Productos separados por coma:\n(pulse Cancelar para Salir)\n\n";

    for (const item of productos) {
        salidaProductos += "#" + item[0] + " - " + item[1] + " x $" + item[3] + "\n";
    }

    let cancelar = false;

    while (!cancelar) {
        let productoSeleccionado = Number(prompt(salidaProductos));

        if (productoSeleccionado) {
            if (productoSeleccionado <= productos.length) {
                carrito.push(productos[productoSeleccionado - 1]);
            }
        } else {
            cancelar = true;
        }
    }

    return carrito;
}

const informarCompra = (carrito) => {
    let mensaje = "";

    if (carrito.length == 0) {
        mensaje = "Carrito Vacío!";
    } else {
        mensaje = "Carrito:\n\n";
        let total = 0;

        for (const item of carrito) {
            mensaje += item[1] + " x $" + item[3] + "\n";
            total += item[3];
        }

        mensaje += "\nTotal a Pagar: $" + total;
    }

    return mensaje;
}

const CarritoDeCompra = () => {
    const productos = obtenerProductos();
    const carrito = agregarProductosAlCarrito(productos);
    const mensaje = informarCompra(carrito);
    alert(mensaje);

    //alert(informarCompra(agregarProductosAlCarrito(obtenerProductos()))); // Es equivalente a la línea de arriba
}