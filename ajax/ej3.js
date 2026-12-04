//EL MANEJO DE ERRORES CON EL CATCH Y response.ok YA ESTABA HECHO EN EL 2
let ul = document.getElementsByTagName("ul")[0];

fetch("https://reqres.in/api/users?page=1")
    .then((response)=> {
        if(!response.ok){
            throw new Error("Error de petición");
        }
        return response.json();})
        
    .then (datos =>{datos.data.forEach((usuario) => {
        let li = document.createElement("li");
        li.innerHTML = "<b>NOMBRE:</b> " + usuario.first_name + " " + usuario.last_name + ", <b>CORREO:</b> " + usuario.email;
        ul.appendChild(li);
    })})