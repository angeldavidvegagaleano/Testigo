/* Escribe aquí los versos, uno por elemento. La función permanece apagada
   hasta cambiar subtitulosActivos a true en config.js. */
window.TESTIGO_SUBTITULOS = {
  intervaloMs: 52000,
  versos: [
    "abrikostræerne findes, abrikostræerne findes",
       "los albaricoqueros existen, los albaricoqueros existen",
      "bregnerne findes; og brombær, brombær og brom findes; og brinten, brinten",
        "los helechos existen; y zarzamoras, zarzamoras y bromo existen; y el hidrógeno, el hidrógeno",
      "cikaderne findes; cikorie, chrom og citrontræer findes; cikaderne findes; cikaderne, ceder, cypres, cerebellum",
        "las cigarras existen; chicoria, cromo y limoneros existen; las cigarras existen; cigarras, cedros, cipreses, cerebelo",
     "duerne findes; drømmerne, dukkerne dræberne findes; duerne, duerne; dis, dioxin og dagene; dagene findes; dagene døden; og digtene findes; digtene, dagene, døden",
        "las palomas existen; los soñadores, las muñecas los asesinos existen; las palomas, las palomas; niebla, dioxina y días; los días existen; los días la muerte; y los poemas existen; los poemas, los días, la muerte",
     "efteråret findes; eftersmagen og eftertanken findes; og enrummet findes; englene, enkerne og elsdyret findes; enkelthederne findes, erindringen, erindringens lys; og efterlyset findes, egetræet",
        "el otoño existe; el regusto y la reflexión existen; y el lugar retirado existe; los ángeles, las viudas y el alce existen; las particularidades existen, el recuerdo, la luz del recuerdo; y la luz posterior existe, el roble",
     "fiskehejren findes, med sin gråblå hvælvede ryg findes den, med sin fjertop sort og sine halefjer lyse findes den; i kolonier findes den; i den såkaldt Gamle Verden; findes også fiskene;",
        "la garza real existe, con su abovedada espalda gris azulada existe, con su negro copete y sus claras plumas caudales existe; en colonias existe; en el llamado Viejo Mundo; también los peces existen;",
     "grænserne findes, gaderne, glemslen",
        "las fronteras existen, las calles, el olvido",
     "og græs og agurker og geder og gyvel, begejstringen findes, grænserne findes;",
        "y hierba y pepinos y cabras y retama, el entusiasmo existe, las fronteras existen;",
     "grenene findes, vinden der løfter dem findes, og grenenes eneste tegning",
        "las ramas existen, el viento que las levanta existe y el dibujo único de las ramas",
     "af netop det træ der kaldes egetræet findes, af netop det træ der kaldes asketræet, birketræet, cedertræet findes, og tegningen gentaget",
        "justo del árbol que se llama roble existe, justo del árbol que se llama fresno, abedul, el cedro existe y el dibujo repetido",
     "findes, i havegangens grus; findes også gråden, og gederams og gråbynke findes, gidslerne, grågåsen, grågåsens unger;",
        "existe, en la gravilla del sendero del jardín; existe también el llanto, y el epilobio y la artemisa existen, los rehenes, el ánsar común, las crías del ánsar;"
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

    temporizador = window.setTimeout(function () {
      indice = (indice + 1) % datos.versos.length;
      mostrarVerso();
    }, datos.intervaloMs);
  }

  document.addEventListener("testigo:silencio", function () {
    if (!window.TESTIGO_CONFIG.subtitulosActivos || !datos.versos.length || temporizador !== null) return;
    mostrarVerso();
  });

  document.addEventListener("testigo:ruido", function () {
    if (temporizador !== null) window.clearTimeout(temporizador);
    temporizador = null;
    indice = 0;
    elemento.hidden = true;
    elemento.textContent = "";
  });
}());
