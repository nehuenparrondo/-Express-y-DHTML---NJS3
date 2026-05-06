const caja = document.getElementById('caja-dblclick');
const log = document.getElementById('log');
let contador = 0;

caja.addEventListener('dblclick', () => {
  contador++;
  caja.style.background = '#388bfd22';
  caja.style.borderColor = '#388bfd';
  log.textContent = `[dblclick] Doble click detectado. Total: ${contador} veces.`;
  setTimeout(() => {
    caja.style.background = '';
    caja.style.borderColor = '';
  }, 500);
});
