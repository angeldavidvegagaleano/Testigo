/* Ajustes iniciales para la instalación. El nivel medido por el navegador es
   dBFS (nivel relativo digital), no una medición calibrada de dB SPL. */
window.TESTIGO_CONFIG = {
  video: "media/testigo.mp4",
  // El estado cambia a silencio al bajar de este nivel.
  umbralSilencioDbfs: -48,
  // El estado cambia a ruido al superar este nivel. La diferencia crea histéresis.
  umbralRuidoDbfs: -42,
  frecuenciaLecturaMs: 100,
  subtitulosActivos: false
};
