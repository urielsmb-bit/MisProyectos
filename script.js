// 30 minutos en milisegundos
let tiempoRestante = 30 * 60 * 1000;

function actualizarContador() {

    if (tiempoRestante <= 0) return;

    const minutos = Math.floor(tiempoRestante / (1000 * 60));
    const segundos = Math.floor((tiempoRestante % (1000 * 60)) / 1000);

    const cajas = document.querySelectorAll(".box");

    cajas[0].textContent = "00"; // días (no usado)
    cajas[1].textContent = "00"; // horas (no usado)
    cajas[2].textContent = String(minutos).padStart(2, "0");
    cajas[3].textContent = String(segundos).padStart(2, "0");

    tiempoRestante -= 1000;
}

// Actualiza cada segundo
setInterval(actualizarContador, 1000);

// Ejecutar inmediatamente
actualizarContador();