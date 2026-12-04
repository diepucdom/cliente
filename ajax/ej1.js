//EJEMPLO: {"id":1,"email":"george.bluth@reqres.in","first_name":"George","last_name":"Bluth","avatar":"https://reqres.in/img/faces/1-image.jpg"}

fetch("https://reqres.in/api/users?page=1")
    .then((response)=> {
        if(!response.ok){
            throw new Error("Error de petición");
        }
        return response.json();})
        
    .then (datos =>{datos.data.forEach((usuario) => {
        console.log(usuario.first_name + ", ");
    })})