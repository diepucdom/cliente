fetch("https://randomuser.me/api/?results=10&gender=male&nat=es")
    .then(response=>response.json())
    .then(datos => {
        console.log(datos.results);
        console.log(datos.info);
        datos.results.forEach((usuario) => {
            let nuevoUsuario = document.createElement("div");
            nuevoUsuario.innerHTML = "<img src='" + usuario.picture.medium + "' alt='Imagen de usuario'>" + "<b>NOMBRE:</b> " + usuario.name.first + " " + usuario.name.last + ", <b>CORREO:</b> " + usuario.email;
            document.getElementById("usuarios").innerHTML += "<div>" + nuevoUsuario.innerHTML + "</div>";
        });
    })
    .catch(error=>console.log(error));
