function registrar() {
  // Limpiar errores previos
  document.querySelectorAll('.error').forEach(e => e.remove());

  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const edad = document.getElementById('edad').value.trim();
  const generoEl = document.querySelector('input[name="genero"]:checked');
  const provincia = document.getElementById('provincia').value;
  const intereses = Array.from(document.querySelectorAll('.checkbox-grupo input:checked')).map(cb => cb.value);

  // Validaciones simples
  let hayError = false;

  function mostrarError(id, mensaje) {
    const campo = document.getElementById(id).parentElement;
    const err = document.createElement('span');
    err.className = 'error';
    err.textContent = mensaje;
    campo.appendChild(err);
    hayError = true;
  }

  if (!nombre) mostrarError('nombre', 'El nombre es obligatorio.');
  if (!email || !email.includes('@')) mostrarError('email', 'Ingresá un email válido.');
  if (!edad || edad < 1 || edad > 120) mostrarError('edad', 'Ingresá una edad válida.');
  if (!provincia) {
    const sel = document.getElementById('provincia');
    const err = document.createElement('span');
    err.className = 'error';
    err.textContent = 'Seleccioná una provincia.';
    sel.parentElement.appendChild(err);
    hayError = true;
  }

  if (hayError) return;

  const genero = generoEl ? generoEl.value : 'No especificado';
  const interesesStr = intereses.length > 0 ? intereses.join(', ') : 'Ninguno';

  // Mostrar resultado
  const panel = document.getElementById('resultado-panel');
  const contenido = document.getElementById('resultado-contenido');

  const datos = [
    { label: 'Nombre completo', valor: nombre },
    { label: 'Email', valor: email },
    { label: 'Edad', valor: `${edad} años` },
    { label: 'Género', valor: genero },
    { label: 'Provincia', valor: provincia },
    { label: 'Intereses', valor: interesesStr },
  ];

  contenido.innerHTML = datos.map(d => `
    <div class="dato-fila">
      <span class="dato-label">${d.label}</span>
      <span class="dato-valor">${d.valor}</span>
    </div>
  `).join('');

  panel.style.display = 'flex';
  panel.scrollIntoView({ behavior: 'smooth' });
}

function limpiarFormulario() {
  document.getElementById('nombre').value = '';
  document.getElementById('email').value = '';
  document.getElementById('edad').value = '';
  document.querySelectorAll('input[name="genero"]').forEach(r => r.checked = false);
  document.getElementById('provincia').value = '';
  document.querySelectorAll('.checkbox-grupo input').forEach(cb => cb.checked = false);
  document.querySelectorAll('.error').forEach(e => e.remove());
  document.getElementById('resultado-panel').style.display = 'none';
}
