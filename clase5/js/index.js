// Funciones
/* let mensaje = "Hola a Todos!";
alert(mensaje);
console.log(mensaje);

alert(mensaje);
console.log(mensaje); */

// Declaración Clásica o Tradicional usando la palabra reservada "function" sin parámetros
/* function mostrarMensaje() { // Declarar la función
    let mensaje = "ARGENTINA GANÓ EL MUNDIAL (PONELE)";
    alert(mensaje);
    console.log(mensaje);
}

mostrarMensaje(); // invocar/ejecutar a la función (con los paréntesis) */

// Declaración de una función con parámetros, cada parámetro estará separado por comas (puede tener 1 a n)
/* function mostrarMensaje(texto) {
    alert(texto.toUpperCase());
    console.log(texto + "!!!");
}

mostrarMensaje("ARGENTINA 0 - 1 ESPAÑA");
let sensaciones = "DOLOR, ANGUSTIA, TRISTEZA";
mostrarMensaje(sensaciones); */

/* let nombre = prompt("Ingrese su Nombre:");
let apellido = prompt("Ingrese su Apellido:");
let edad = prompt("Ingrese su Edad:"); */

/* function sayHi(mica, lorenzo, age) {
    alert("Hi, " + mica + " " + lorenzo);
} */

/* function sayHi(valor1, valor2) {
    //let valor2 = "Cucurella";
    alert("Hi, " + valor1 + " " + valor2);
}

//sayHi(nombre, apellido);
sayHi("Gonzalo", "Soto", 24, "Buenos Aires", "Argentina"); */

/* let resultado = IMC(85, 1.76);
alert("El IMC ES: " + resultado);
console.log("El IMC ES: " + resultado); */

// Opción #A => Ejecutando diferentes funciones
/* let weight = Number(prompt("Ingrese su Peso:"));
let height = Number(prompt("Ingrese su Altura:"));
let resultado = IMC(weight, height);
let estadoSalud = composicionCorporal(resultado);
salidaEstadoSalud(resultado, estadoSalud); */

// Opción #B => Abstracción de funciones
//calculoIMC();

//todo código que se ejecuta después del return se lo conoce como código innacesible. La ejecución de la función muere en el return
/* function saludar(texto) {
    return texto.toUpperCase();
    console.log("Hola a Todos!"); 
}

saludar("Holis"); */

// Opción #2 => Función anónima. Es una función que no me lleva nombre, pero se guarda en una variable
// Como buena práctica siempre las funciones anónima y flecha definiarla como CONSTANTES
/* const saludar = function() {
    alert("Hola a Todos!")
}

//saludar = "Hola";
saludar(); */

// Opción #3 => Función flecha o Arrow Function (mismo concepto que la función anónima pero no lleva la palabra "function")
/* const saludar = (nombre) => {
    alert("Hola, " + nombre)
}

saludar("Juan");
saludar("Pedro");
saludar("María"); */


// Variable global vs Variable local
/* let valor = 100; // variable global

const sumar = (valor2) => {
    //let valor = 10; // variable local (la que tiene prioridad dentro de la función, es la variable local)
    let valor3 = 50; // variable local (el ámbito (scrope) de esa variable solo es dentro de la función
    return valor + valor2 + valor3;
}

let resultado = sumar(100);
alert("El resultado es: " + resultado);
console.log(valor); // Funciona, siempre y cuando la variable "valor" este declarada
//console.log(valor3); // Falla, porque valor3 no es una variable global, sino local dentro de la función "sumar" */

carritoDeCompras();