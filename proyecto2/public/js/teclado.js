const input = document.getElementById('input-teclado');
const log = document.getElementById('log');

input.addEventListener('keyup', (e) => {
  log.innerHTML = `[keyup] Tecla presionada: <strong>${e.key}</strong> | Código: ${e.code} | Texto actual: "${e.target.value}"`;
});
