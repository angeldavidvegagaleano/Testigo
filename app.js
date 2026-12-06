(function () {
  "use strict";

  var config = window.TESTIGO_CONFIG;
  var video = document.getElementById("fondo");
  var interfaz = document.getElementById("interfaz");
  var estado = document.getElementById("estado");
  var botonInicio = document.getElementById("iniciar");
  var calibracion = document.getElementById("calibracion");
  var controlSilencio = document.getElementById("umbral-silencio");
  var controlRuido = document.getElementById("umbral-ruido");
  var valorSilencio = document.getElementById("valor-silencio");
  var valorRuido = document.getElementById("valor-ruido");
  var nivelAudio = document.getElementById("nivel-audio");
  var botonPantalla = document.getElementById("pantalla-completa");
  var contextoAudio;
  var analizador;
  var datos;
  var flujo;
  var temporizador;
  var reproduciendo = false;

  video.src = config.video;
  video.loop = true;
  video.muted = false;
  video.volume = 1;
  video.playsInline = true;

  controlSilencio.value = config.umbralSilencioDbfs;
  controlRuido.value = config.umbralRuidoDbfs;

  function actualizarValores() {
    valorSilencio.value = Number(controlSilencio.value) + " dBFS";
    valorRuido.value = Number(controlRuido.value) + " dBFS";
  }

  function establecerEstado(texto) {
    estado.textContent = texto;
  }

  function detenerVideo() {
    if (!reproduciendo) return;
    reproduciendo = false;
    video.pause();
    document.body.classList.add("en-negro");
    document.dispatchEvent(new CustomEvent("testigo:ruido"));
  }

  function reproducirVideo() {
    if (reproduciendo) return;
    reproduciendo = true;
    document.body.classList.remove("en-negro");
    document.dispatchEvent(new CustomEvent("testigo:silencio"));
    var promesa = video.play();
    if (promesa && typeof promesa.catch === "function") {
      promesa.catch(function (error) {
        reproduciendo = false;
        establecerEstado("No se pudo reproducir el video con sonido. Comprueba el archivo y vuelve a activar el micrófono.");
        console.error("[TESTIGO] Error al iniciar el video:", error);
      });
    }
  }

  function medirDbfs() {
    analizador.getByteTimeDomainData(datos);
    var sumaCuadrados = 0;
    for (var i = 0; i < datos.length; i += 1) {
      var muestra = (datos[i] - 128) / 128;
      sumaCuadrados += muestra * muestra;
    }
    var rms = Math.sqrt(sumaCuadrados / datos.length);
    return rms > 0 ? 20 * Math.log10(rms) : -100;
  }

  function leerMicrofono() {
    var dbfs = medirDbfs();
    var silencio = Number(controlSilencio.value);
    var ruido = Number(controlRuido.value);
    nivelAudio.textContent = "Nivel de entrada: " + Math.max(-100, dbfs).toFixed(1) + " dBFS";

    if (dbfs <= silencio) {
      establecerEstado("Silencio detectado · video en reproducción");
      reproducirVideo();
    } else if (dbfs >= ruido) {
      establecerEstado("Ruido detectado · imagen a negro");
      detenerVideo();
    } else {
      establecerEstado("Nivel intermedio · se conserva el estado anterior");
    }
  }

  function validarUmbrales(cambio) {
    // Mantiene el umbral de ruido por encima del de silencio para evitar oscilaciones.
    if (Number(controlRuido.value) <= Number(controlSilencio.value)) {
      if (cambio === "silencio") {
        controlRuido.value = Math.min(-10, Number(controlSilencio.value) + 1);
        if (Number(controlRuido.value) <= Number(controlSilencio.value)) {
          controlSilencio.value = Number(controlRuido.value) - 1;
        }
      } else {
        controlSilencio.value = Number(controlRuido.value) - 1;
      }
    }
    actualizarValores();
  }

  function sincronizarModoPantalla() {
    document.body.classList.toggle("pantalla-completa", Boolean(document.fullscreenElement));
  }

  function iniciar() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      establecerEstado("Este navegador no permite acceder al micrófono. Usa HTTPS o localhost.");
      return;
    }

    botonInicio.disabled = true;
    establecerEstado("Esperando permiso para usar el micrófono…");

    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      flujo = stream;
      contextoAudio = new (window.AudioContext || window.webkitAudioContext)();
      var fuente = contextoAudio.createMediaStreamSource(flujo);
      analizador = contextoAudio.createAnalyser();
      analizador.fftSize = 2048;
      analizador.smoothingTimeConstant = 0.15;
      datos = new Uint8Array(analizador.fftSize);
      fuente.connect(analizador);

      calibracion.hidden = false;
      botonInicio.hidden = true;
      interfaz.classList.add("activa");
      establecerEstado("Midiendo el sonido ambiente…");
      leerMicrofono();
      temporizador = window.setInterval(leerMicrofono, config.frecuenciaLecturaMs);
    }).catch(function (error) {
      botonInicio.disabled = false;
      establecerEstado("No se obtuvo acceso al micrófono. Revisa el permiso del navegador e inténtalo de nuevo.");
      console.error("[TESTIGO] No se pudo acceder al micrófono:", error);
    });
  }

  controlSilencio.addEventListener("input", function () { validarUmbrales("silencio"); });
  controlRuido.addEventListener("input", function () { validarUmbrales("ruido"); });
  botonInicio.addEventListener("click", iniciar);

  botonPantalla.addEventListener("click", function () {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function (error) {
        console.warn("[TESTIGO] No se pudo activar pantalla completa:", error);
      });
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  });
  document.addEventListener("fullscreenchange", sincronizarModoPantalla);

  video.addEventListener("error", function () {
    establecerEstado("No se encontró el video. Añade el archivo en " + config.video + ".");
    console.error("[TESTIGO] No se pudo cargar el video:", config.video);
  });

  window.addEventListener("beforeunload", function () {
    if (temporizador) window.clearInterval(temporizador);
    if (flujo) flujo.getTracks().forEach(function (pista) { pista.stop(); });
    if (contextoAudio && contextoAudio.state !== "closed") contextoAudio.close();
  });

  actualizarValores();
}());
