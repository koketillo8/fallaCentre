console.log("JavaScript conectado correctamente");

//*ARRAY DE EVENTOS*//
const eventos = [
    {
titulo: "Final del Mundial",
descripcion: "Cena de sobaquillo y ganas de celebración. Tras la victoria abriremos barra.",
fecha:"14 de julio de 2026",
},
{
titulo: "Torres de Serrano",
descripcion: "Excursion didactica a las torres de Serrano",
fecha:"14 de agosto de 2026",
}
];

//*OBTENER DATOS DE EVENTOS DEL DOOM*//
const tituloEvento = document.querySelector(".titulo-evento");
const descripcionEvento = document.querySelector(".descripcion-evento");
const fechaEvento = document.querySelector(".fecha-evento");

//*FUNCION MOSTRAR DATOS EVENTOS SEGUN INDICE*//
function mostrarEvento(indice){
tituloEvento.textContent = eventos[indice].titulo; 
descripcionEvento.textContent = eventos[indice].descripcion;
fechaEvento.textContent = eventos[indice].fecha;
}

//*OBTENER DATOS DE BOTON*//
const boton = document.querySelector(".boton-timeline");

//*CUANDO CLIQUEES EL BOTON EMPEZARA LA FUNCION MOSTRAR EVENTO*//
boton.addEventListener("click", function () {
    mostrarEvento(0);
});

//*
const puntosLista = document.querySelectorAll(".punto-evento");
for(let i = 0; i < puntosLista.length; i++){

    puntosLista[i].addEventListener("click", function(){
    mostrarEvento(i);
});
}