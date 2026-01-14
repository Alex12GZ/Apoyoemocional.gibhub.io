// SOLO PARA index.html
if (document.getElementById("welcomeText")) {

    let nombre = prompt("¿Cuál es tu nombre?");

    if (nombre === null || nombre === "") {
        nombre = "Usuario";
    }

    document.getElementById("welcomeText").textContent =
        "Bienvenido " + nombre;

    // Redirigir después de 5 segundos
    setTimeout(() => {
        window.location.href = "main.html";
    }, 5000);
}
