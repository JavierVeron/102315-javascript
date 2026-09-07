const renderProducto = () => {
    const contenido = document.getElementById("contenido");
    const producto = productos.find(item => item.id == 1);
    //console.log(producto);
    
    let salida = `<div class="col-md-4 offset-md-2 text-end">
    <img src="${producto.imagen}" class="img-fluid" alt="${producto.nombre}" />
    </div>
    <div class="col-md-4">
    <h1 class="fw-bold">${producto.nombre}</h1>
    <p>${producto.descripcion}</p>
    <p id="precio" class="card-text fw-bold" data-precio="${producto.precio}">$${producto.precio}</p>
    <p><input type="text" id="cupon" class="form-control" value="" /></p>
    <p><button id="boton" class="btn btn-warning fw-bold">Validar Cupón</button></p>
    <p id="resultado"></p>
    </div>`;
    contenido.innerHTML = salida;
}

// Consumo de API con Promesas utlizando los métodos .then() .catch()
const renderUsers = () => {
    const contenido2 = document.getElementById("contenido2");

    fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
        let salida = "";

        for (const user of data) {
            salida += `<div class="col-md-4">
            <div class="card border-0 text-center">
                <div class="card-body bg-warning mb-3 shadow-lg p-3 mb-5 rounded">
                    <h5 class="card-title fw-bold">${user.name}</h5>
                    <p class="card-text">${user.username}</p>
                    <p class="card-text">${user.email}</p>
                </div>
            </div>
            </div>`;
        }

        contenido2.innerHTML = salida;
    })
}

// Consumo de API con Async/Await (ejecuta funciones de manera asíncrona)
/* const renderProductos = async () => {
    const contenido3 = document.getElementById("contenido3");

    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    let salida = "";

    data.forEach(item => {        
        salida += `<div class="col-md-3">
        <div class="card border-0 text-center">
            <img src="${item.image}" class="card-img-top" alt="${item.title}" />
            <div class="card-body">
                <h5 class="card-title">${item.title}</h5>
                <p class="card-text">$${item.price}</p>
                <a href="#" class="btn btn-warning">Agregar (+)</a>
            </div>
        </div>
        </div>`;
    })

    contenido3.innerHTML = salida;
} */

// Consumo de API con Async/Await y Try/Catch (ejecuta funciones de manera asíncrona y manejo de errores)
const renderProductos = async () => {
    const contenido3 = document.getElementById("contenido3");

    try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        let salida = "";

        data.forEach(item => {        
            salida += `<div class="col-md-3">
            <div class="card border-0 text-center">
                <img src="${item.image}" class="card-img-top" alt="${item.title}" />
                <div class="card-body">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text">$${item.price}</p>
                    <a href="#" class="btn btn-warning">Agregar (+)</a>
                </div>
            </div>
            </div>`;
        })

        contenido3.innerHTML = salida;
    } catch (error) {
        contenido3.innerHTML = `<div class="alert alert-danger" role="alert">
        <h3 class="fw-bold">Error!</h3>
        <p>Error en acceder a la API!</p>
        </div>`;
    }
}

renderProducto();
renderUsers();
renderProductos();