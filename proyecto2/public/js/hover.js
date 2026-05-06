const caja = document.getElementById('caja-hover');
const log = document.getElementById('log');

caja.addEventListener('mouseover', () => {
  caja.style.background = '#1f6feb';
  caja.style.color = '#fff';
  caja.textContent = '¡Mouse encima!';
  log.textContent = '[mouseover] El mouse entró al elemento.';
});

caja.addEventListener('mouseout', () => {
  caja.style.background = '';
  caja.style.color = '';
  caja.textContent = 'Pasá el mouse por acá';
  log.textContent = '[mouseout] El mouse salió del elemento.';
});
