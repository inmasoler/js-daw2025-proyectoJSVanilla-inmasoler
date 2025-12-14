let esPantallaInicial = true;

function checkEmail(event){
    const errorEmail = document.getElementById("error-email");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Formato xxxx@yyyy.zzzz
    const email=event.target.value;

    if (!emailRegex.test(email)) {
        errorEmail.innerHTML = 'El email es incorrecto';
        event.target.select();
        return false;
    } else {
        errorEmail.style.display = 'none';
        setCookie('usuario', email, 365)

        return window.location.href = './acceso.html';
    }
}


function inicioPrograma(){
    const step1=document.getElementById("container_inicio");
    const step2=document.getElementById("login")

    function cambiarPantalla(){
        if(!esPantallaInicial){
            return
        } else {
            step1.classList.add("ocultar");
            step2.classList.remove("ocultar");
        }
    }

    function checkTrigger(event){
        if(event.ctrlKey && event.key=="F10"){
            cambiarPantalla();
        }
    }

    window.addEventListener("keydown", checkTrigger);
    setTimeout(cambiarPantalla,10000);

    const userEmail=document.getElementById("user");
    userEmail.addEventListener("blur", checkEmail);

}


inicioPrograma();