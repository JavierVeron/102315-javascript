// Bucles
// Imprime valores del 0..4
/* for (let i=0; i<5; i++) {
    alert("Número #" + i);
} */
// Imprime valores del 0..4
/* for (let i=1; i<=5; i++) {
    alert("Número #" + i);
} */

// Contador
/* let contador = 0;

for (i=0; i<=6; i++) {
    if (i == 10) {
        console.log("El valor de i es: " + i);
        //break; // Detener la ejecución de mi bucle
    }
    
    if (i == 5) {
        console.log("Salto a la siguiente interación");
        continue; // Salta a la siguiente interación
    }

    contador = contador + i;
}

alert("La suma total es: " + contador); */

// Contador invertido (imprime valores de forma descendente)
/* for (let i=10; i>0; i--) {
    console.log("Número #" + i);
} */

// While (mientras que la condición sea verdadera se ejecutará)
// Si la condición no se cumple de entrada, posiblemente no se ejecute nunca el While
/* let i=1;

while (i<=10) {
    console.log("Número #" + i);
    i++;
} */

/* let menorEdad = true;

while (menorEdad) {
    let edad = Number(prompt("Ingrese su Edad:"));

    if (edad < 18) {
        menorEdad = confirm("Sos menor de edad?");    
    
        if (menorEdad) {
            alert("CONFIRMADO: Sos Menor de Edad!")
            break;
        }
    } else {
        alert("CONFIRMADO: Sos mayor de edad (" + edad + ")");
        menorEdad = false;
    }
} */

// Do.. While (Garantiza que se ejecute 1 vez el While)
/* let i=0; // Si i vale 11 ya no entra al While

while (i<=10) {
    console.log("Número #" + i);
    i++;
} */


/* let i = 11; // Por más que i valga 11, se ejecuta al menos 1 vez

do {
    console.log("Número #" + i);
    i++;
} while (i<=10); */


// Carrito de Compras
// 1- Hacer un carrito de Compras utilizando For, un sumador al final informar el total a Pagar
// 2- Hacer un carrito de Compras utilizando un While, donde se preguntar si se desea agregar un producto con su precio (confirm), informar el total a pagar

// Carrito
/* let cantidad = Number(prompt("Cúantos productos deseas agregar?")); //2
let total = 0;
let carrito = "";

if (!cantidad) {
    alert("Debe ingresar un valor numérico!"); // entrada
} else {
    let i;

    for (i=1; i<=cantidad; i++) {
        let producto = prompt("Ingrese el Producto #"+i); // entrada
        let precio = Number(prompt("Ingrese el precio del Producto #"+i)); // entrada
        let mensaje = "[" + producto + "] $" + precio;
        alert("Agregaste: " + mensaje);
        carrito += mensaje + "\n"; // proceso de los datos
        total += precio; // proceso de los datos
    }
    
    alert(carrito + "\nEl total a pagar es: $" + total); // salida
} */

// Marcador de Resultados de Futbol
let hayPartido = true
let salida = "";
const equipo1 = "INGLATERRA"; 
const equipo2 = "ARGENTINA";
let contadorEquipo1 = 0;
let contadorEquipo2 = 0;
let golesEquipo1 = "";
let golesEquipo2 = "";

while (hayPartido) {
    let equipo = prompt("Ingrese 1 (" + equipo1 + ") o 2 (" + equipo2 + ")");
    let jugador = prompt("Ingrese el Nombre del Jugador que metió el Gol:");
    let minuto = Number(prompt("Ingrese los minutos del Gol"));

    if (equipo == 1) {
        contadorEquipo1++;
        golesEquipo1 += jugador + " " + minuto + "' ";
    } else {
        contadorEquipo2++;
        golesEquipo2 += jugador + " " + minuto + "' ";
    }

    hayPartido = confirm("El partido sigue jugandose?");
}

salida += equipo1 + " " + contadorEquipo1 + " - " + contadorEquipo2 + " " + equipo2 + "\n\n";
salida += golesEquipo1.trim() + " - " + golesEquipo2.trim();
alert(salida);