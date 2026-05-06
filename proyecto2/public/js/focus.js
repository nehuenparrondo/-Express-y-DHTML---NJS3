const log = document.getElementById('log');
const campos = document.querySelectorAll('.input-evento');

campos.forEach(campo => {
  campo.addEventListener('focus', () => {
    log.textContent = `[focus] El campo "${campo.placeholder}" recibió el foco.`;
  });
  campo.addEventListener('blur', () => {
    log.textContent = `[blur] El campo "${campo.placeholder}" perdió el foco. Valor ingresado: "${campo.value}"`;
  });
});
