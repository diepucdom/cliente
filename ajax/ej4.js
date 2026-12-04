fetch("https://reqres.in/api/users", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: "Diego",
        job: "Developer"
    })
})
.then(response => {
    if (!response.ok) {
        throw new Error("Error en la petición");
    }
    return response.json();
})
.then(datos => {
    console.log(datos);
})
.catch(error => {
    console.log("Error:", error);
});