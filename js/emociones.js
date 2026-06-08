function guardarEmocion(){

    let emocion =
        document.getElementById("emocion").value;

    if(emocion === ""){

        alert("Seleccione una emoción");
        return;
    }

    let emociones =
        JSON.parse(localStorage.getItem("emociones"))
        || [];

    emociones.push(emocion);

    localStorage.setItem(
        "emociones",
        JSON.stringify(emociones)
    );

    let mensaje = "";

    if(emocion === "Feliz"){
        mensaje =
        "Excelente trabajo, sigue así.";
    }

    if(emocion === "Neutral"){
        mensaje =
        "Mantén el equilibrio y sigue avanzando.";
    }

    if(emocion === "Triste"){
        mensaje =
        "Recuerda que cada día trae nuevas oportunidades.";
    }

    if(emocion === "Estresado"){
        mensaje =
        "Organiza tus tareas paso a paso.";
    }

    if(emocion === "Cansado"){
        mensaje =
        "Tómate pequeños descansos y recarga energía.";
    }

    document.getElementById("mensaje")
        .innerHTML = mensaje;

    alert("Emoción registrada correctamente");
}