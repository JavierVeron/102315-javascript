// Estructuras de Control (if..else if.. switch)
let edad = 14;
let dinero = 9000;
let precioCerveza = 5000;
let estadoCivil;
let horarioMenores = 21;
let recargoCompraMenores = 2000;

// IF (condición es verdadera) => Ejecuta lo encerrado entre llaves
/* if (dinero >= precioCerveza) {
    alert("Podes comprar Cerveza!")
} */

// IF.. ELSE
/* if (dinero >= precioCerveza) {
    alert("Podes comprar Cerveza!")
} else {
    alert("No, no podes comprar Cerveza!")
} */

//estadoCivil = prompt("Tenes novia o pareja?").toUpperCase(); // SI => SI / Si => SI => si => SI / sI => SI

/* if (estadoCivil == "SI") {
    alert("Perfecto, tenes pareja!");
} else {
    alert("Ok, forever alone!");
} */

// Operadores AND => && y OR => || (2 veces la barra vertical)



// Operador AND &&
// V y V => V
// V y F => F
// F y V => F
// F y F => F
/* if ((dinero >= precioCerveza) && (edad >= 18)) { // F y V => F
    alert("Podes comprar Cerveza!");
} else {
    alert("No, no podes comprar Cerveza!");
} */

// Operador OR ||
// V o V => V
// V o F => V
// F o V => V
// F o F => F
/* if ((estadoCivil == "SI") || (estadoCivil == "SÍ")) {
    alert("Perfecto, tenes pareja!");
} else {
    alert("Ok, forever alone!");
} */

//let hora = Number(prompt("Que hora es?"));

/* if (hora < horarioMenores) {
    if (edad < 18) {
        if ((dinero >= (precioCerveza + recargoCompraMenores))) {
            alert("Podes comprar Cerveza!");
        } else {
            console.log("Estoy acá!");
            alert("No, no podes comprar Cerveza!");
        }
    } else {
        if ((dinero >= precioCerveza)) {
            alert("Podes comprar Cerveza!");
        } else {
            alert("No, no podes comprar Cerveza!");
        }
    }
} else {
    if ((dinero >= precioCerveza) && (edad >= 18)) {
        alert("Podes comprar Cerveza!");
    } else {
        alert("No, no podes comprar Cerveza!");
    }
} */

// Validar si es mayor a 18 años
/* let edad = Number(prompt("Que edad tenes?"));

if (edad > 18) {
    alert("Sos mayor de edad!")
} else {
    alert("Sos menor de edad!")
} */

// IF.. else IF
/* let tipoTemperatura = prompt("Ingrese C (Celsius) o F (Farenheit)").toUpperCase(); // c => C
let temperatura = Number(prompt("Cuantos grados de temperatura hay en este momento?"));

if (tipoTemperatura == "C") {
    if (temperatura < 10) {
        alert("Hace frío")
    } else if (temperatura < 20) {
        alert("Está fresquito...")
    } else if (temperatura < 30) {
        alert("Está caluroso!")
    } else if (temperatura < 40) {
        alert("Hace calor!")
    } else if (temperatura < 50) {
        alert("Calor extremo! Asegurese de tener hidratacion")
    } else {
        alert("ALERTA ROJA! 🚨 NO SALGA DE SU CASA!")
    }
} else {
    if (temperatura < 50) {
        alert("Hace frío")
    } else if (temperatura < 60) {
        alert("Está fresquito...")
    } else if (temperatura < 86) {
        alert("Está caluroso!")
    } else if (temperatura < 104) {
        alert("Hace calor!")
    } else if (temperatura < 122) {
        alert("Calor extremo! Asegurese de tener hidratacion")
    } else {
        alert("ALERTA ROJA! 🚨 NO SALGA DE SU CASA!")
    }
} */

// SWITCH
//let letra = prompt("Ingrese una letra:").toUpperCase();

/* if (letra == "A") {
    alert("Ingresaste la vocal 'A'!");
} else if (letra == "E") {
    alert("Ingresaste la vocal 'E'!");
} else if (letra == "I") {
    alert("Ingresaste la vocal 'I'!");
} else if (letra == "O") {
    alert("Ingresaste la vocal 'O'!");
} else if (letra == "U") {
    alert("Ingresaste la vocal 'U'!");
} else {
    alert("La letra ingresada no es una vocal!");
} */

// Es una función simplificada de else if... donde solo compara 1 valor
/* switch(letra) {
    case "A":
        alert("Ingresaste la vocal 'A'!");
        break;
    case "E":
        alert("Ingresaste la vocal 'E'!");
        break;
    case "I":
        alert("Ingresaste la vocal 'I'!");
        break;
    case "O":
        alert("Ingresaste la vocal 'O'!");
        break;
    case "U":
        alert("Ingresaste la vocal 'U'!");
        break;
    default:
        alert("La letra ingresada no es una vocal!");
        break;
} */


// Operadores Lógicos
let valor1 = 10; // number
let valor2 = "10"; // string
let letra1 = "A";
let letra2 = "A";

// Comparación == (compara solo valores)
/* if (valor1 == valor2) {
    alert(valor1 + " y " + valor2 + " son iguales!")
} else {
    alert("No son iguales!")
}

if (letra1 == letra2) {
    alert(letra1 + " y " + letra2 + " son iguales!")
} else {
    alert("No son iguales!")
} */

// Distinto => !=
/* if (valor1 != valor2) {
    alert(valor1 + " y " + valor2 + " son distintos!")
} else {
    alert("Son iguales!")
}

if (letra1 != letra2) {
    alert(letra1 + " y " + letra2 + " son distintas!")
} else {
    alert("Son iguales!")
} */

// Igualdad estricta === (compara valor y tipo de dato)
/* if (valor1 === valor2) {
    alert(valor1 + " y " + valor2 + " son estrictamente iguales!")
} else {
    alert("No son estrictamente iguales!")
}

if (letra1 === letra2) {
    alert(letra1 + " y " + letra2 + " son estrictamente iguales!")
} else {
    alert("No son estrictamente iguales!")
} */

// Distinto estricto === (compara valor y tipo de dato)
/* if (valor1 !== valor2) {
    alert(valor1 + " y " + valor2 + " son estrictamente distintos!")
} else {
    alert("Son estrictamente iguales!")
}

if (letra1 !== letra2) {
    alert(letra1 + " y " + letra2 + " son estrictamente distintas!")
} else {
    alert("Son estrictamente iguales!")
} */

// Operadores numérico
// > (mayor) / >= (mayor o igual) / < (menor) // <= (menor o igual)

// Operador AND (&&)
let mayorEdad = true
let dineroEnCuenta = 2000

/* if (mayorEdad) {
    alert("Podes comprar Alcohol!")
} else {
    alert("No, no podes comprar Alcohol!")
}
// Es equivalente (es lo mismo)
if (mayorEdad == true) {
    alert("Podes comprar Alcohol!")
} else {
    alert("No, no podes comprar Alcohol!")
} */

/* if ((dineroEnCuenta >= 3000) && mayorEdad) {
    alert("Podes comprar Alcohol! (AND)")
} else {
    alert("No, no podes comprar Alcohol! (AND)")
} */

// Operador (||)
/* if ((dineroEnCuenta >= 3000) || mayorEdad) {
    alert("Podes comprar Alcohol! (OR)")
} else {
    alert("No, no podes comprar Alcohol! (OR)")
} */

// NOT (!)
/* if (!mayorEdad) {
    alert("No, no podes comprar Alcohol!")
} else {
    alert("Podes comprar Alcohol!")
} */

//- (- 10) => 10

// Doble Negación !(!) => true
/* if (!(!mayorEdad)) {
    alert("Podes comprar Alcohol!")
} else {
    alert("No, no podes comprar Alcohol!")
} */

