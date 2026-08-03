// Objetos
// Declarar un Objeto
/* const auto = {marca:"Audi", modelo:"A3", puertas:5, motor:1.8, hatchback:true}
console.log(auto); */
// Acceder a los datos de propiedad
/* let mensaje = auto.marca + " " + auto.modelo + " (" + auto.puertas + " puertas)";
console.log(mensaje);
alert(mensaje); */

/* const persona = {nombre:"Leandro", apellido:"Weimann", edad:24};
alert("El es " + persona.name + " " + persona.lastname);
//persona = {nombre:"Leandro", apellido:"Weimann", edad:23}; // No se puede pisar la constante
persona.edad = 23; // Modificar el valor de la propiedad edad
persona.provincia = "Buenos Aires"; // Agrega la propiedad si no existe, y si existe la pisa
persona.fiel = true;
persona.provincia = "Corrientes";
console.log(persona); */

// Otra forma de accder a los datos de un objeto como Array
/* alert("El es " + persona.nombre + " " + persona.apellido + " (obj)"); // Como Objeto
alert("El es " + persona["nombre"] + " " + persona["apellido"] + " (array)"); // Como Array */


// Vamos a crear un Objeto con una propiedad que contiene una función
/* let edad = "30"; // variable global

const persona = {
    nombre:"Fabián",
    apellido:"Larrosa",
    saludar:function() {
        let nombre = "Tomas"; // variable local
        alert("Hola, " + nombre.toUpperCase() + " [" + this.apellido.toUpperCase() + "]");
    }
}

console.log(persona);
console.log(persona.nombre);
persona.saludar(); */

// Como eliminar una propiedad de un objeto
/* const persona = {
    nombre:"Sabrina",
    apellido:"DAmico",
    edad:23,
    ciudad:"CABA"
}

console.log(persona);
delete persona.ciudad; // Eliminar la propiedad (con su valor) del objeto persona
console.log(persona); */

// Creo un objeto
/* const IMC = {
    calcular:(peso, altura) => {
        return (peso / (altura * altura)).toFixed(2);
    }
}

let peso = Number(prompt("Ingrese su Peso:"));
let altura = Number(prompt("Ingrese su Altura:"));
console.log("Su IMC es: " + IMC.calcular(peso, altura)); */


// Funciones constructoras
/* const persona1 = {
    nombre:"Sabrina",
    apellido:"DAmico",
    edad:23,
    ciudad:"CABA"
}
const persona2 = {
    name:"Tomás",
    lastname:"Soler",
    age:24,
    city:"CABA",
    single:true
} */

// Declarar una función constructora (si o si hay que utilizar con function)
/* function Auto (marca, modelo, puertas = 5) {
    this.marca = marca;
    this.modelo = modelo;
    this.puertas = puertas + " puertas";
    this.vendido = false;
    this.vender = function() {
        this.vendido = true;
        console.log("El auto " + this.marca + "(" + this.modelo + ") se ha vendido!");
    }
}

const auto1 = new Auto("Fiat", "Cronos", 5);
const auto2 = new Auto("Peugeot", "208 GTI", 3);
console.log(auto1);
console.log(auto1.marca + " " + auto1.modelo);
console.log(auto2);
console.log(auto2.marca + " " + auto2.modelo);
auto2.vender();
console.log(auto2); */


// Clases
class Auto {
    constructor(valor1, valor2, valor3 = 5, valor4 = 100, valor5 = 100, valor6 = 100) {
        this.marca = valor1; // Estas son las propiedades (variables)
        this.modelo = valor2;
        this.puertas = valor3;
        this.vendido = false;
        this.potencia = {cv:valor4, hp:valor5}
        this.torque = valor6;
    }

    getMarca() {
        return this.marca;
    }

    getModelo() {
        return this.modelo
    }

    getPuertas() {
        return this.puertas + " puertas";
    }

    getPotenciaCV() {
        return this.potencia.cv + " CV";
    }

    getPotenciaHP() {
        return this.potencia.hp + " HP";
    }

    getTorque() {
        return this.torque + " Nm";
    }

    vender() { // Esto es un método (función)
        this.vendido = true;
        console.log("El auto " + this.marca + " (" + this.modelo + ") se ha vendido!");
    }

    mostrarModelo() {
        let salida = "Marca: " + this.getMarca() + "\n";
        salida += "Modelo: " + this.getModelo() + "\n";
        salida += "Puertas: " + this.getPuertas() + "\n";
        salida += "Potencia: " + this.getPotenciaCV() + " / " + this.getPotenciaHP() + "\n";
        salida += "Torque: " + this.getTorque();

        return salida;
    }

    mejorarPotencia() { // Modificar la propiedad potencia
        this.potencia.cv = this.potencia.cv * 1.27;
        this.potencia.hp = this.potencia.hp * 1.27;
        this.torque = this.torque * 1.45;
    }
}

/* const auto1 = new Auto("Fiat", "Cronos", 5);
const auto2 = new Auto("Peugeot", "208 GTI", 3);
console.log(auto1);
console.log(auto1.marca + " " + auto1.modelo);
console.log(auto2);
console.log(auto2.marca + " " + auto2.modelo);
auto2.vender();
console.log(auto2);
alert(auto2.mostrarModelo()); */

let marca = prompt("Ingrese Marca del Auto:");
let modelo = prompt("Ingrese Modelo del Auto:");
let puertas = Number(prompt("Ingrese la cantidad de puertas:"));
let pontenciaCV = Number(prompt("Ingrese la Potencia en CV:"));
let pontenciaHP = Number(prompt("Ingrese la Potencia en HP:"));
let torque = Number(prompt("Ingrese el Torque en Nm:"));
const nuevoAuto = new Auto(marca, modelo, puertas, pontenciaCV, pontenciaHP, torque);
console.log(nuevoAuto);
alert(nuevoAuto.mostrarModelo());
alert("Mejoramos la performance...");
nuevoAuto.mejorarPotencia();
alert(nuevoAuto.mostrarModelo());










