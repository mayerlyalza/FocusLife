function registrarUsuario() {

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let password = document.getElementById("password").value;

    if(nombre === "" || correo === "" || password === ""){

        alert("Por favor complete todos los campos");
        return;
    }

    let usuario = {
        nombre: nombre,
        correo: correo,
        password: password
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));

    alert("Usuario registrado correctamente");

    window.location.href = "login.html";
}