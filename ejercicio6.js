document.getElementById("btnCargar").addEventListener("click", cargarUsuario);

async function cargarUsuario() {
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/users/2");
        const usuario = await respuesta.json();

        document.getElementById("nombre").textContent  = "Nombre: " + usuario.name;
        document.getElementById("email").textContent   = "Email: " + usuario.email;
        document.getElementById("ciudad").textContent  = "Ciudad: " + usuario.address.city;

    } catch (error) {
        console.log("Error:", error);
    }
}