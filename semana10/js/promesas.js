// Promesas
const IrAlCine = () => {
    return new Promise((resolve, reject) => {
        console.log("Estoy dentro de la Promesa");
        //resolve("OK, Vamos al Cine!"); // Pasar el estado de la promesas de "pending" a "fullfilled" (completada)
        reject("NO, No puedo ir porque se XX!"); // Pasar el estado de la promesas de "pending" a "rejected" (rechazada)
    })
}

const validarCupon = (cupon) => {
    return new Promise((res, rej) => {
        if (cupon == "CUPON10") {
            res("CUPON ASIGNADO! Tenés 10% de Descuento!");
        } else {
            rej("NO EXISTE EL CUPON INGRESADO!");
        }
    })
}

const validarCuponIngresado = () => {
    const cupon = document.getElementById("cupon");
    const precio = document.getElementById("precio");
    const resultado = document.getElementById("resultado");

    validarCupon(cupon.value)
    .then(data => { // Cuando se completa la promesa (fullfilled)
        const precioActualizado = (precio.dataset.precio) * 0.9;                
        precio.innerHTML = "$" + precioActualizado;
        resultado.innerHTML = `<div class="alert alert-success" role="alert">${data}</div>`;
        //console.info("Promesa completada");
        //console.log(data);
    })
    .catch(error => { // Cuando se rechaza la promesa (rejected)
        resultado.innerHTML = `<div class="alert alert-danger" role="alert">${error}</div>`;
        //console.error("Promesa rechazada");
        //console.log(error);    
    })
    .finally(() => { // Se ejecuta al final, independientemente si se cumple o no, siempre se ejecuta
        console.log("Validación de Cupón terminada!");
    })

    cupon.value = ""; // Limpiar el campo
}

document.getElementById("boton").addEventListener("click", validarCuponIngresado)

// Accediendo a una API con API Fetch
/* fetch("https://jsonplaceholder.typicode.com/users")
.then(response => response.json())
.then(json => {
    console.log("Name: " + json[0].name);
    console.log("Username: " + json[0].username);
    console.log("Phone: " + json[0].phone);
}) */