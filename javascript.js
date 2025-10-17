// ------------------ FUNCIONES EXISTENTES (entrar / salir / scroll) ------------------
function entrar() {
    window.location.href = "pagina_principal.html"; 
}

function salir() {
    window.location.href = "https://www.google.com"; 
}

// Botón subir al inicio
const btnSubir = document.getElementById("btnSubir");
if (btnSubir) {
    btnSubir.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// Botón bajar al final
const btnBajar = document.getElementById("btnBajar");
if (btnBajar) {
    btnBajar.addEventListener("click", () => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    });
}
