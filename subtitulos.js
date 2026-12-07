/* Escribe aquí los versos, uno por elemento. La función permanece apagada
   hasta cambiar subtitulosActivos a true en config.js. */
window.TESTIGO_SUBTITULOS = {
  intervaloMs: 5000,
  versos: [
    // "Primer verso.",
    // "Segundo verso."
  ]
};

(function () {
  "use strict";

  var datos = window.TESTIGO_SUBTITULOS;
  var elemento = document.getElementById("subtitulos");
  var indice = 0;
  var temporizador = null;

  function mostrarVerso() {
    if (!window.TESTIGO_CONFIG.subtitulosActivos || !datos.versos.length) return;
    elemento.textContent = datos.versos[indice];
    elemento.hidden = false;
    indice = (indice + 1) % datos.versos.length;
  }

  document.addEventListener("testigo:silencio", function () {
    if (!window.TESTIGO_CONFIG.subtitulosActivos || !datos.versos.length || temporizador) return;
    mostrarVerso();
    temporizador = window.setInterval(mostrarVerso, datos.intervaloMs);
  });

  document.addEventListener("testigo:ruido", function () {
    if (temporizador) window.clearInterval(temporizador);
    temporizador = null;
    elemento.hidden = true;
    elemento.textContent = "";
  });
}());
