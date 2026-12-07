
function saludo() {
    let nombre = prompt("Introduce tu nombre");

    if (nombre === null) {
        return;
    }

    document.getElementById("saludo").innerHTML = `<p>Bienvenido ${nombre}!</p>`

}