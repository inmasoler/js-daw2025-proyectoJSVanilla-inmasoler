function setCookie(cname, cvalue, exdays) {
  var d = new Date();
  d.setTime(d.getTime()+ exdays * 24 * 60 * 60 * 1000);
  var expires='expires='+d.toUTCString();
  document.cookie = cname + '=' + cvalue + ';' + expires + ';path=/';
}


function getCookie(cname){
    const name = cname + "=";
    const decodedCookie = document.cookie;
    const trozos = decodedCookie.split(";");

    for (let i = 0; i < trozos.length; i++) {
        let c = trozos[i].trim();
        if(c.startsWith(name)){
            return c.substring(name.length);
        }
    }

    return "";
}