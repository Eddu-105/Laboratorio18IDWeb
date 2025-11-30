function cargarUsuario() {

    fetch("https://jsonplaceholder.typicode.com/users/10")
        .then(respuesta => respuesta.json())   
        .then(data => {
            console.log("Nombre:", data.name);
            console.log("Usuario:", data.username);
            console.log("Email:", data.email);
        })
        .catch(error => console.log("Error:", error));
}

cargarUsuario();