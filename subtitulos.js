/* Escribe aquí los versos, uno por elemento. La función permanece apagada
   hasta cambiar subtitulosActivos a true en config.js. */
window.TESTIGO_SUBTITULOS = {
  intervaloMs: 5000,
  versos: [
    "abrikostræerne findes, abrikostræerne findes",
    "los albaricoqueros existen, los albaricoqueros existen",
     "bregnerne findes; og brombær, brombær og brom findes; og brinten, brinten",
    "los helechos existen; y zarzamoras, zarzamoras y bromo existen; y el hidrógeno, el hidrógeno",
     "cikaderne findes; cikorie, chrom og citrontræer findes; cikaderne findes; cikaderne, ceder, cypres, cerebellum",
    "las cigarras existen; chicoria, cromo y limoneros existen; las cigarras existen; cigarras, cedros, cipreses, cerebelo",
    "duerne findes; drømmerne, dukkerne dræberne findes; duerne, duerne; dis, dioxin og dagene; dagene findes; dagene døden; og digtene findes; digtene, dagene, døden",
    "las palomas existen; los soñadores, las muñecas los asesinos existen; las palomas, las palomas; niebla, dioxina y días; los días existen; los días la muerte; y los poemas existen; los poemas, los días, la muerte",
    "efteråret findes; eftersmagen og eftertanken findes; og enrummet findes; englene, enkerne og elsdyret findes; enkelthederne findes, erindringen, erindringens lys; og efterlyset findes, egetræet og elmetræet findes, og enebærbusken, ensheden, ensomheden findes, og edderfuglen og edderkoppen findes, og eddiken findes, og eftertiden, eftertiden",
    "el otoño existe; el regusto y la reflexión existen; y el lugar retirado existe; los ángeles, las viudas y el alce existen; las particularidades existen, el recuerdo, la luz del recuerdo; y el resplandor crepuscular existe, el roble y el olmo existen, y el enebro, la semejanza, la soledad existen; y el éider y la araña existen, y el vinagre existe, y la posteridad, la posteridad"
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
