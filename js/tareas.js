let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

mostrarTareas();

function agregarTarea(){

    let tarea = document.getElementById("tarea").value;

    if(tarea === ""){

        alert("Ingrese una tarea");
        return;
    }

    tareas.push(tarea);

    localStorage.setItem(
        "tareas",
        JSON.stringify(tareas)
    );

    document.getElementById("tarea").value = "";

    mostrarTareas();
}

function mostrarTareas(){

    let lista = document.getElementById("listaTareas");

    lista.innerHTML = "";

    tareas.forEach(function(tarea){

        lista.innerHTML += `
            <li>${tarea}</li>
        `;
    });
}