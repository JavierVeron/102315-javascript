const renderProductos = () => {
    const contenido = document.getElementById("contenido");
    let salida = "";

    productos.forEach(item => {        
        salida += `<div class="col-md-4">
        <div class="card border-0 text-center">
            <img src="${item.imagen}" class="card-img-top" alt="${item.nombre}" />
            <div class="card-body">
                <h5 class="card-title">${item.nombre}</h5>
                <p class="card-text">$${item.precio}</p>
                <a href="#" class="btn btn-warning">Agregar (+)</a>
            </div>
        </div>
        </div>`;
    })

    contenido.innerHTML = salida;
}

renderProductos()