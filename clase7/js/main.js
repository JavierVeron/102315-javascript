// Arrays
// Opción #1 => Declarar una array con [] y se separan los valores con coma ","
/* const nombres = ["Agustín", "Fabian", "Rodrigo", "Liliana"];
console.log(nombres);
// Opción #2 => Declarar una array con la función Array() y se separan los valores con coma ","
const nombres2 = Array("Gonzalo", "Germán", "Micaela", "Sabrina", "Rodolfo");
console.log(nombres2); */

// Array Mixto
/* const datosUsuario = [1, "José Alvarez", "jose.alvarez@gmail.com", "soyUnCrack2022", true, [1, "Britney Spears", "One More Time"]];
console.log(datosUsuario);

// Como accedo a los datos?
alert("Hola, soy " + datosUsuario[1] + " y mi email es " + datosUsuario[2] + " y vivo en " + datosUsuario[100]); */

// Array de Productos
// ID, Nombre del Producto, Descripcion, Precio y Imagen del Producto
/* const producto1 = [1, "Hamburguesa", "El sabor de la carne 100% vacuna más deliciosa, acompañado del pan más esponjoso, kétchup, mostaza y cebolla triturada.", 7000, "https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$kqXzqebG/200/200/original?country=ar"];
const producto2 = [2, "Hamburguesa con Queso", "Carne 100% vacuna, queso derretido y mostaza, kétchup y cebolla triturada, es algo que nunca puede fallar. Un clásico que nunca pasa de moda.", 8000, "https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$kqX8TYcp/200/200/original?country=ar"];
const producto3 = [3, "McFiesta", "Hamburguesa elaborada con carne 100% de carne vacuna, mayonesa, lechuga, tomate.", 10000, "https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$kqXakvb9/200/200/original?country=ar"];
//console.log(producto1, producto2, producto3); */

// Declarar un Array que contiene varios Arrays (Matriz => Fila y Columna)
/* const productos = [producto1, producto2, producto3];
console.log(productos);
alert("(" + productos[0][0] + ") - " + productos[0][1] + "\n" + productos[0][2] + "\n$" + productos[0][3] + " pesos");
alert("(" + productos[2][0] + ") - " + productos[2][1] + "\n" + productos[2][2] + "\n$" + productos[2][3] + " pesos"); */

// Como modificar los datos
const nombres = ["Agustín", "Fabian", "Rodrigo", "Liliana"];
/* console.log(nombres);
nombres[2] = "Gonzalo";
console.log(nombres);
nombres[5] = "Micaela";
console.log(nombres);
console.log(nombres[4]); // Sale undefined porque no hay ningún valor en esa posición */


// Propiedades y Métodos de Arrays
/* console.log(nombres);
console.log("Cantidad de Elementos: " + nombres.length); // 4
const ultimoElemento = nombres[nombres.length - 1]; // Me va a traer el último elemento
console.log("Ultimo elemento: " + ultimoElemento);
const ultimoElemento2 = nombres.at(-1); // Es equivalente a lo de arriba
console.log("Elemento: " + ultimoElemento2); */

// Métodos Pop y Push
/* let nombre = prompt("Ingrese su Nombre #1"); // Crear un variable
nombres.push(nombre); // Agrega un nuevo elemento al final del Array
console.log(nombres);
let nombreEliminado = nombres.pop(); // Quita el último del elemento del Array y lo devuelve
console.log(nombres);
console.log("Nombre Eliminado #1: " + nombreEliminado); */

// Métodos Shift y Unshift
/* let nombre2 = prompt("Ingrese su Nombre #2"); // Crear un variable
nombres.unshift(nombre2); // Agrega un nuevo elemento al comienzo del Array
console.log(nombres);
let nombreEliminado2 = nombres.shift(); // Quita el primer el elemento del Array y lo devuelve
console.log(nombres);
console.log("Nombre Eliminado #2: " + nombreEliminado2); */


console.log(nombres);
// toString() => convierte todo el contenido del Array en un String
//console.log(nombres.toString()); 

// Includes => busca un elemento en el Array
//console.log(nombres.includes("Rodrigo"));
/* const nombreIngresado = prompt("Ingrese el nombre a buscar:");

if (nombres.includes(nombreIngresado)) {
    alert("Existe el nombre " + nombreIngresado + " en el Array!");
} else {
    alert("Error! No existe " + nombreIngresado + " en el Array!");
} */

// IndexOf => Devuelve la posición del elemento
/* const nombreIngresado = prompt("Ingrese el nombre a buscar:");

if (nombres.indexOf(nombreIngresado) >= 0) {
    alert("Existe el nombre " + nombreIngresado + " en el Array!");
} else {
    alert("Error! No existe " + nombreIngresado + " en el Array!");
} */

// Sort => Ordena el Array de forma ascendente
/* nombres.sort(); 
console.log(nombres);
const numeros = [20, 50, 10, 2, -2, 1];
console.log(numeros);
console.log(numeros.sort()); */

// Reverse => Invierte el orden de los elementos del Array
/* nombres.sort();
console.log(nombres); // Acá aparece el Array ordenado ascedente
nombres.reverse(); // Acá aparece el Array invertido
console.log(nombres);
const numeros = [20, 50, 10, 2, -2, 1];
console.log(numeros);
console.log(numeros.reverse()); */

// Join => Devolver un array convertido en string con un caracter de concatenación
/* const nombreSalida = nombres.join(" | ");
console.log(nombreSalida); */

// Splice => Permite agregar / editar / eliminar elementos de un Array
// Eliminar 1 elemento a partir de la posición 1
//nombres.splice(1, 1);
//nombres.splice(1, 2); // Aquí elimino 2 elementos a partir de la posición 1
//console.log(nombres);
// Agregar 1 elemento en la posición 4 
/* nombres.splice(4, 0, "Vasy"); 
console.log(nombres); */
// Agregar 1 elemento en la posición 4 
/* nombres.splice(4, 0, "Sabrina"); // Corre al último elemento a la posición 5 y agrega Sabrina en la posición 4
console.log(nombres); 
nombres.splice(4, 1, "Laura"); // Reemplaza (Edita) el elemento de la posición 4 con el valor "Laura"
console.log(nombres);  */


// Cómo recorrer un Array
// Opción #1 => Recorremos el array con un for (de forma ascedente)
const cantElementos = nombres.length; // 4

/* for(let i=0; i<cantElementos; i++) {
    alert(nombres[i]);
} */

// Recorrer el for de forma descedente
/* for(let i=(cantElementos-1); i>=0; i--) {
    alert(nombres[i]);
} */

// Opción #2 => Recorremos el Array con la función For .. of
/* for (const nombre of nombres) {
    alert("Nombre: [" + nombre + "]");
} */

// Opción #3 => Recorremos el Array con el método forEach()
nombres.forEach((item) => {
    alert("Nombre: [" + item + "]");
})