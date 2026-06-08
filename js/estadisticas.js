let tareas =
    JSON.parse(localStorage.getItem("tareas"))
    || [];

let emociones =
    JSON.parse(localStorage.getItem("emociones"))
    || [];

document.getElementById("totalTareas")
    .innerHTML =
    "Total de tareas: " + tareas.length;

document.getElementById("totalEmociones")
    .innerHTML =
    "Registros emocionales: " + emociones.length;

let contador = {};

emociones.forEach(function(emocion){

    contador[emocion] =
        (contador[emocion] || 0) + 1;
});

let mayor = 0;
let frecuente = "Sin datos";

for(let emocion in contador){

    if(contador[emocion] > mayor){

        mayor = contador[emocion];

        frecuente = emocion;
    }
}

document.getElementById("emocionFrecuente")
    .innerHTML =
    "Emoción más frecuente: " + frecuente;