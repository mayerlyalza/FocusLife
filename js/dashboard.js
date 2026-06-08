let usuario = JSON.parse(localStorage.getItem("usuario"));

if(usuario){

    document.getElementById("saludo").innerHTML =
        "Hola, " + usuario.nombre;
}