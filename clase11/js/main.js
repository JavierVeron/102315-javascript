// Funciones de Orden Superior
// Una función que devuelve otra función
/* const esPar = (x) => {
    return x => x % 2
}

const por10 = esPar(2); // x => x % 2
const resultado = por10(10); // 10 => 10 % 2 => 0 (es par)
const resultado2 = por10(9); // 9 => 9 % 2 => 1 (es impar)

console.log(esPar(2));
console.log(resultado);
console.log(resultado2); */

// Otro ejemplo => Es una función que recibe como parámetro un array y una función
/* const numeros = [1, 2, 3, 4, 5];

function multiplicar (unArray, unaFn) {
    for (let i=0; i<unArray.length; i++) {
        let valor = unArray[i];
        unaFn("Valor:" + valor);
        unaFn("Multiplicado x 2: " + valor * 2);
        unaFn("---");
    }
}

multiplicar(numeros, console.log); */


// Find, Filter, Some

// El método includes sirve para un array simple de strings o numbers
/* const nombres = ["Fabian", "Rodrigo", "Gonzalo", "Leando", "Micaela"];
console.log(nombres.includes("Laura")); */ 

// ¿Qué pasa con los array de objetos?
const productos = [
    {id:1, nombre:"Coca Cola", precio:4000, tieneAzucar:"SI", categoria:"gaseosas", stock:2},
    {id:2, nombre:"Coca Cola Zero", precio:3900, tieneAzucar:"NO", categoria:"gaseosas", stock:3},
    {id:3, nombre:"Pepsi", precio:3800, tieneAzucar:"SI", categoria:"gaseosas", stock:2},
    {id:4, nombre:"Pepsi Black", precio:3700, tieneAzucar:"NO", categoria:"gaseosas", stock:2},
    {id:5, nombre:"Quilmes", precio:4500, tieneAzucar:"SI", categoria:"cervezas", stock:4},
]
console.log(productos.includes("Pepsi")); // Esto devuelve false (no sirve)

// Funciona OK, pero deben matchear exactamente mayus y minus
// Método Find => Devuelve el primer elemento que coincida con la condición, sino devuelve undefined
/* const productoBuscado = prompt("Ingrese el Nombre del Producto a buscar:")
const resultado = productos.find(item => item.nombre == productoBuscado);
console.log(resultado); */

// Misma función pero mejorada la validación
/* const productoBuscado = prompt("Ingrese el Nombre del Producto a buscar:"); // pepsi
const resultado = productos.find(item => item.nombre.toUpperCase() == productoBuscado.toUpperCase());
console.log(resultado); */

// Método Filter => Filtra los elemenos que coincida con la condición (devuelve un array)
/* const gaseosas = productos.filter(item => item.categoria == "gaseosas");
const cervezas = productos.filter(item => item.categoria == "cervezas");
const productosConAzucar = productos.filter(item => item.tieneAzucar == "SI");
const productosPorPrecio = productos.filter(item => item.precio >= 3800 && item.precio <= 4000);
console.log(gaseosas);
console.log(cervezas);
console.log(productosConAzucar);
console.log(productosPorPrecio); */

// Método Some => Devolver true/false al primer elemento que coincida con la condicion
/* const productoBuscado = prompt("Ingrese el Nombre del Producto a buscar:"); // pepsi
const resultado = productos.some(item => item.nombre.toUpperCase() == productoBuscado.toUpperCase());

if (resultado) {
    alert("Existe el Producto: " + productoBuscado);
} else {
    alert("Error! No existe el Producto ingresado!");
} */

// Método ForEach => Permite recorrer un array
/* productos.forEach(item => {
    console.log(item.nombre + " $" + item.precio);
    
})

console.log("------");

for (let i=0; i<productos.length; i++) {
    console.log(productos[i].nombre + " $" + productos[i].precio);
}

console.log("------");

for (const item of productos) {
    console.log(item.nombre + " $" + item.precio);
} */

// Método Map => Transformar la salida. Permite crear un nuevo array
/* const nuevosProductos = productos.map(item => ({id:item.id, name:item.nombre.toUpperCase(), price:(item.precio*1.5), status:"new"}));
console.log(nuevosProductos); */

// Método Reduce => Permite realizar una operación matemática y devolver el valor resultante
// Ejemplo: El total a pagar de todos los productos
// Antes
/* let total = 0;

for (const item of productos) {
    total += item.precio;
}

console.log("Total: $" + total); */

// Después
/* const total = productos.reduce((acum, item) => acum += item.precio * item.stock, 0);
console.log("Total: $" + total); */

// Método Concat => Permite concatener 2 o más arrays
/* const gatos = ["Amy", "Benita"];
const perros = ["Morita"];
const pajaritos = ["Pajarito #1", "Pajarito #2"];
const mascotas = gatos.concat(perros);
const mascotas2 = perros.concat(gatos);
const mascotas3 = gatos.concat(perros).concat(pajaritos);
console.log(mascotas);
console.log(mascotas2);
console.log(mascotas3); */

// 3 Formas de Crear un Array
// Opción #1 => Con método Filter
/* const productos1 = productos.filter(item => item);
productos[0].precio = 5000;
console.log(productos);
console.log(productos1); */

// Opción #2 => Con método Filter
/* const productos2 = productos.map(item => item);
productos[0].precio = 5000;
console.log(productos);
console.log(productos2); */

// Opción #3 => Con método Concat
/* const productos3 = productos.concat([]);
productos[0].precio = 5000;
console.log(productos);
console.log(productos3); */


// Adelanto: DOM
const titulo = document.getElementById("titulo");
console.log(titulo);
let valor = 100
let nombre = prompt("Ingresa tu Nombre:")
titulo.innerHTML = valor * 50;
titulo.innerHTML = "coderhouse";
titulo.innerHTML = "Hola, " + nombre;
titulo.className = "tituloGrande"
