let id = prompt("Introduce un id de producto:");
fetch(`https://dummyjson.com/products/${id}`)
    .then(response=>{
        if(!response.ok){
            throw new Error("Error de petición");
        }
        return response.json();
    })
    .then(datos=>{
        document.getElementById("producto").innerHTML = "<b>NOMBRE:</b> " + datos.title + ", <b>PRECIO:</b> " + datos.price + ", <b>Descripción:</b> " + datos.description;
    })
