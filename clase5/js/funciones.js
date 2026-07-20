// Opción #1 => Declaramos una función con la palabra "function" (clásica o tradicional) puede/debe devolver algo con la palabra "return"
function IMC (peso, altura) {
    return (peso / (altura * altura)).toFixed(2);
}

// Función con varios "return"
/* function composicionCorporal(valor) {
    if (valor < 18.5) {
        return "Peso inferior al normal"; //terminaria acá mi función
    } else if ((valor >= 18.5) && (valor <= 24.9)) {
        return "Normal";
    } else if ((valor >= 25) && (valor <= 29.9)) {
        return "Peso superior al normal";
    } else {
        return "Obesidad"
    }
} */

// Función con un solo return
function composicionCorporal(valor) {
    let salida;

    if (valor < 18.5) {
        salida = "Peso inferior al normal"; //terminaria acá mi función
    } else if ((valor >= 18.5) && (valor <= 24.9)) {
        salida = "Normal";
    } else if ((valor >= 25) && (valor <= 29.9)) {
        salida = "Peso superior al normal";
    } else {
        salida = "Obesidad"
    }

    return salida;
}

function salidaEstadoSalud(valor1, valor2) {
    let mensaje = "IMC: " + valor1 + "\n";
    mensaje += "Composición Corporal:" + valor2;
    alert(mensaje);
}

// Una función que llama a otras funciones
function calculoIMC() {
    let peso = Number(prompt("Ingrese su Peso:"));
    let altura = Number(prompt("Ingrese su Altura:"));
    let resultado = IMC(peso, altura);
    let estadoSalud = composicionCorporal(resultado);
    salidaEstadoSalud(resultado, estadoSalud);
}

// Función Carrito de Compras
const carritoDeCompras = () => {
    /* let cantidad = cantProductos();
    cargarProductos(cantidad); */
    cargarProductos(cantProductos()); // Es equivalente a las 2 línea de arriba
}

const cantProductos = () => {
    let cantidad = Number(prompt("Cúantos productos deseas agregar?"));
    
    if (!cantidad) {
        alert("Debe ingresar un valor numérico!");
    }

    return cantidad;
}

const cargarProductos = (cantidad) => {
    let total = 0;
    let carrito = "";
    let i;

    for (i=1; i<=cantidad; i++) {
        let producto = prompt("Ingrese el Producto #"+i); // entrada
        let precio = Number(prompt("Ingrese el precio del Producto #"+i)); // entrada
        let stock = Number(prompt("Ingrese el stock del Producto #"+i)); // entrada
        let mensaje = "[" + producto + "] $" + precio + " x" + stock + " => $" + (precio * stock);
        alert("Agregaste: " + mensaje);
        carrito += mensaje + "\n"; // proceso de los datos
        total += precio * stock; // proceso de los datos
    }

    mensajeSalida(carrito, total);
}

const mensajeSalida = (carrito, total) => {
    alert(carrito + "\nEl total a pagar es: $" + total); // salida
}