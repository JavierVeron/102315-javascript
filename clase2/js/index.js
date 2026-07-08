// Variables
/* let nombre; // declaracion (pero sin valores)
let apellido = "Larrosa"; // declaración y asignación de una variable
console.log(nombre);
console.log(apellido);
nombre = "José"; // asigné un valor;
apellido = "Alvarez"; // volver a asignar un nuevo valor
console.log(nombre);
console.log(apellido); */

// Constantes
/* const IVA = 21;
IVA = 30;
console.log(IVA); */


// Tipos de datos primitivos
/* let nombre = "Vasy Burai"; // String
let nombre2 = 'Vasy Burai'; // String */
/* let edad = 30; // Number
let peso = 85.25; // Float (numéro con decimales)
console.log("Edad:", edad);
console.log(typeof(edad));
console.log("Peso:", peso);
console.log(typeof(peso)); */

/* let soltero = false; // Boolean (true / false) => Sin comillas
let casado = "true"; // String
console.log(soltero); // true
console.log(typeof(soltero)); // boolean
console.log(casado); // true
console.log(typeof(casado)); // String */


// CONCATENACIÓN DE STRINGS
/* let nombre = "Micaela";
let apellido = "Lorenzo";
let espacio = " "
alert("1- Hola" + nombre); // sin espacio
alert("2- Hola" + espacio + nombre);
alert("3- Hola" + " " + nombre);
alert("4- Hola " + nombre);
nombre = "Juan";
apellido = "Franchi";
let mensaje = "Hola, " + nombre + " " + apellido; // Crear un string concatenando texto y variables
//mensaje = "Hola";
//mensaje = {id:1, nombre:"Coca Cola", precio:4000}; // Object
alert(mensaje);
console.log(mensaje);
let edad = 25;
//mensaje = mensaje + " y tengo " + edad + " años!";  // sobreescribo nuevamente la variable mensaje, con el valor previo mas un nuevo texto
mensaje += " y tengo " + edad + " años!";  // equivalente a la línea de arriba (versión más simplificada)
alert(mensaje); */

// Operaciones aritméticas
let valor1 = 10;
let valor2 = 20;
// SUMA "+"
//let resultado = valor1 + valor2;
//console.log("SUMA", resultado);
// RESTA "-"
//let resultado = valor1 - valor2;
//console.log("RESTA", resultado);
// MULTIPLICACIÓN "*""
//let resultado = valor1 * valor2;
//console.log("MULTIPLICACIÓN", resultado);
// DIVISIÓN "/"
//let resultado = valor1 / valor2;
//console.log("DIVISIÓN", resultado);
//let calculo = valor2 % valor1; // te devuelve el resto
//console.log(calculo);
//console.log("PAR", calculo);

/* let valorZapatillas = 200000;
let interes = 20;
let valorZapatillasConInteres = valorZapatillas + ((valorZapatillas * interes) / 100);

console.log("Valor Zapatillas $" + valorZapatillas + " pesos");
console.log("Interés: " + interes + "%");
console.log("Zapatillas con Interés: $" + valorZapatillasConInteres + " pesos"); */

// Prompt
/* let nombre = prompt("Ingrese su Nombre:");
let edad = prompt("Ingrese su Edad:");
alert("Mi Nombre es " + nombre + " y tengo " + edad + " años")
console.log(nombre);
console.log(edad); */

//let peso = parseInt(prompt("Peso:")); // Convierte un string a número, pero solamente toma la parte entera
/* let peso = parseFloat(prompt("Peso:")); // Convierte un string a número, pero solamente toma la parte entera y decimal (flotantes)
peso = peso + 10; // No me sumó, me concatenó el valor
console.log("Peso:", peso); */


// Calculadora de IMC
//https://www.texasheart.org/heart-health/heart-information-center/topics/calculadora-del-indice-de-masa-corporal-imc/

/* Calculo es peso dividido la altura al cuadrado (se puede resolver multiplicando 2 veces la altura) */
/* Utilizar prompt para ingresar datos con parseFloat, alert para mostrar el resultado final */

/* let altura = parseFloat(prompt("Ingrese su Altura")); // Ingrese un valor (string) y convertimos a un valor numérico con decimales
let peso = parseFloat(prompt("Ingrese su Peso")); // Ingrese un valor (string) y convertimos a un valor numérico con decimales
console.log(altura);
console.log(peso);
let imc = peso / (altura * altura); // Calculamos el IMC
console.log("Mi IMC es: " + imc.toFixed(2) + "%"); */

// CALCULADORA DE PRESTAMOS
/* importe, tasa de interes, cuotas, iva */
/* Informar el valor de las cuotas */

