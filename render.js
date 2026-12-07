
function saludo() {
    let nombre = prompt("Introduce tu nombre");

    if (nombre === null) {
        return;
    }

    document.body.innerHTML = `<p>Bienvenido ${nombre}!</p>`

}