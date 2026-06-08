function iniciarSesion(){

    let correo = document.getElementById("correo").value;
    let password = document.getElementById("password").value;

    let usuario = JSON.parse(localStorage.getItem("usuario"));

    if(usuario === null){

        alert("No existe un usuario registrado");
        return;
    }

    if(
        correo === usuario.correo &&
        password === usuario.password
    ){

        alert("Bienvenido " + usuario.nombre);

        window.location.href = "dashboard.html";

    }else{

        alert("Correo o contraseña incorrectos");
    }
}