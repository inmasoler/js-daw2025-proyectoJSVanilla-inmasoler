const form=document.getElementById("form");
const inputPregunta=document.getElementById("pregunta");
const inputPuntuacion=document.getElementById("puntuacion");
const inputGrabar=document.getElementById("grabar");
const inputCancelar=document.getElementById("cancelar");

let listaRespuestas = [];
let id_incremental = 0;

function inicializarApp() {
    listaRespuestas = cargarRespuestasIniciales();
    pintarPreguntas(listaRespuestas, true);


    inputPregunta.addEventListener("input",actualizarGrabar);
    inputPuntuacion.addEventListener("input",actualizarGrabar);
    const radios = document.querySelectorAll('input[name="valores"]')
    radios.forEach(radio => radio.addEventListener("change", actualizarGrabar));

}


function evaluarFormulario(){
    const textoPregunta = inputPregunta.value;
    const isChecked = document.querySelector('input[name="valores"]:checked');
    const puntosTexto = inputPuntuacion.value;
    const puntos = parseInt(puntosTexto, 10);    

    const preguntaValida = textoPregunta.trim() != "";
    const radioValido = isChecked != null;
    const puntosValidos = (!isNaN(puntos) && puntos>=0 && puntos<=9 && puntosTexto.length===1);

    return preguntaValida && radioValido && puntosValidos;
}


function cargarRespuestasIniciales(){
    const valorActual = getCookie("preguntas");
    let respuestas=[];

    if(valorActual){
        try{
            respuestas=JSON.parse(valorActual);
        } catch(e){
            respuestas=[];
        }
    }

    respuestas.forEach((respuesta) => {
        id_incremental = Math.max(id_incremental, respuesta.id_pregunta) + 1
    });

    return respuestas;
}

function mostrarPreguntas(preguntas) {
    mensaje.classList.add("ocultar");
    preguntas.forEach(pregunta => addRow(pregunta.id_pregunta, pregunta.pregunta, pregunta.valor, pregunta.puntuacion, pregunta.estado));
}

function pintarPreguntas(preguntas, delay = false) {
    if (!delay) {
        mostrarPreguntas(preguntas);
        return;
    }

    setTimeout(() => mostrarPreguntas(preguntas), 5000);
}

function actualizarGrabar(){
    const esValido=evaluarFormulario();
    inputGrabar.disabled= !esValido;
}


function desactivarCancelar(){
    inputCancelar.disabled=true;
}

function activarCancelar() {
    inputCancelar.disabled=false;
}

function addRow(id_pregunta, pregunta, valor, puntuacion, estado){
    const tabla=document.getElementById("tbody");
    
    const fila=document.createElement("tr");
    const tdPregunta=document.createElement("td");
    const tdValor=document.createElement("td");
    const tdPuntuacion=document.createElement("td");
    const tdEstado=document.createElement("td");
    
    tdPregunta.innerText=pregunta;
    tdValor.innerText=valor;
    tdPuntuacion.innerText=puntuacion;
    tdEstado.innerText=estado;
    
    fila.appendChild(tdPregunta);
    fila.appendChild(tdValor);
    fila.appendChild(tdPuntuacion);
    fila.appendChild(tdEstado);
    
    tabla.appendChild(fila);
    
    fila.id = id_pregunta;
    tdPregunta.id = "celda_pregunta_" + id_pregunta;
    tdValor.id = "celda_valor_" + id_pregunta;
    tdPuntuacion.id = "celda_puntuacion_" + id_pregunta;
    tdEstado.id = "celda_estado_" + id_pregunta;

}

function actualizarEstado(id_pregunta, nuevoEstado) {
    const tdEstado = document.getElementById("celda_estado_" + id_pregunta);
    tdEstado.innerHTML = nuevoEstado;
}


inicializarApp();



inputGrabar.addEventListener("click", function (event) {
    event.preventDefault();
    
    const textoPregunta = inputPregunta.value;
    const isChecked = document.querySelector('input[name="valores"]:checked');
    const puntos = parseInt(inputPuntuacion.value, 10);

    const respuesta={
        id_pregunta: id_incremental,
        pregunta: textoPregunta,
        valor: isChecked.value,
        puntuacion: puntos,
        estado: "Guardando..."
    }

    id_incremental+=1;
    addRow(respuesta.id_pregunta, respuesta.pregunta, respuesta.valor, respuesta.puntuacion, respuesta.estado);

    desactivarCancelar();
    setTimeout(function(){
        try {
            respuesta.estado = "OK";
            listaRespuestas.push(respuesta);
            const nuevoValor=JSON.stringify(listaRespuestas);
            setCookie("preguntas", nuevoValor, 365);
        } catch (error) {
            respuesta.estado = "ERROR"
        }

        actualizarEstado(respuesta.id_pregunta, respuesta.estado);
        activarCancelar();

    }, 5000);
    
    actualizarGrabar();
    form.reset();

})


inputCancelar.addEventListener("click", function(event){
    event.preventDefault();
    window.location.href = './acceso.html';
})