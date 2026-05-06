const posicion = document.getElementById('posicion-scroll');

window.addEventListener('scroll', () => {
  const scrollY = Math.round(window.scrollY);
  posicion.textContent = `[scroll] ScrollY: ${scrollY}px`;
  const porcentaje = Math.round((scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
  posicion.textContent += ` | Porcentaje recorrido: ${porcentaje}%`;
});
