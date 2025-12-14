const inicioPreguntas=document.getElementById("preguntas");
const accessed = document.getElementById("accessed")
const notAccessed = document.getElementById("not-accessed")
const lastAccessedSpan = document.getElementById("last-accessed")
const usernameSpan = document.getElementById("username")

function iniciarPantalla2(){
    const usuario=getCookie("usuario");
    const ultimoAcceso=getCookie("ultimoAcceso");

    if(usuario){
        usernameSpan.innerHTML = usuario;
    } 
    
    if(ultimoAcceso) {
        accessed.classList.remove("ocultar");
        notAccessed.classList.add("ocultar");
        lastAccessedSpan.innerHTML = ultimoAcceso;
    }

    const ahora=new Date();

    const textoFecha=ahora.toLocaleString();
    setCookie("ultimoAcceso", textoFecha, 365);
}


inicioPreguntas.addEventListener("click", preguntas);
window.addEventListener("DOMContentLoaded", iniciarPantalla2);

function preguntas(){
    window.location.href = './preguntas.html';
}
