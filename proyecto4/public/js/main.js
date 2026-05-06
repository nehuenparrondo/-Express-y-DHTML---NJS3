const nodos = []; // array de elementos <a> creados

function log(msg) {
  const logDiv = document.getElementById('log');
  const linea = document.createElement('div');
  linea.textContent = `> ${msg}`;
  logDiv.prepend(linea);
}

function renderizarNodo(index) {
  const contenedor = document.getElementById('zona-nodos');
  const placeholder = contenedor.querySelector('.placeholder');
  if (placeholder) placeholder.remove();

  // Buscar si ya existe la tarjeta del nodo
  let tarjeta = document.getElementById(`tarjeta-${index}`);
  const a = nodos[index];

  if (!tarjeta) {
    tarjeta = document.createElement('div');
    tarjeta.className = 'nodo-link';
    tarjeta.id = `tarjeta-${index}`;
    contenedor.appendChild(tarjeta);
  }

  tarjeta.innerHTML = `
    <a href="${a.getAttribute('href')}" title="${a.getAttribute('title')}" target="${a.getAttribute('target') || '_self'}">
      ${a.textContent}
    </a>
    <span class="nodo-attrs">
      href="${a.getAttribute('href')}" | 
      title="${a.getAttribute('title')}" | 
      target="${a.getAttribute('target') || '_self'}"
    </span>
  `;
}

function crearNodo(texto, href, titulo) {
  // Verificar si ya existe
  const yaExiste = nodos.some(n => n.getAttribute('href') === href);
  if (yaExiste) { log(`Nodo "${texto}" ya existe.`); return; }

  const a = document.createElement('a');
  a.textContent = texto;
  a.setAttribute('href', href);
  a.setAttribute('title', titulo);
  a.setAttribute('target', '_blank');

  const index = nodos.length;
  nodos.push(a);
  renderizarNodo(index);
  log(`Creado nodo <a>: href="${href}" | texto="${texto}"`);
}

function modificarHref(index, nuevoHref) {
  if (!nodos[index]) { log(`Nodo ${index} no existe. Crealo primero.`); return; }
  const anterior = nodos[index].getAttribute('href');
  nodos[index].setAttribute('href', nuevoHref);
  renderizarNodo(index);
  log(`Modificado atributo href del nodo ${index}: "${anterior}" → "${nuevoHref}"`);
}

function modificarTexto(index, nuevoTexto) {
  if (!nodos[index]) { log(`Nodo ${index} no existe. Crealo primero.`); return; }
  const anterior = nodos[index].textContent;
  nodos[index].textContent = nuevoTexto;
  renderizarNodo(index);
  log(`Modificado texto del nodo ${index}: "${anterior}" → "${nuevoTexto}"`);
}

function modificarTarget(index) {
  if (!nodos[index]) { log(`Nodo ${index} no existe. Crealo primero.`); return; }
  const actual = nodos[index].getAttribute('target') || '_self';
  const nuevo = actual === '_blank' ? '_self' : '_blank';
  nodos[index].setAttribute('target', nuevo);
  renderizarNodo(index);
  log(`Modificado atributo target del nodo ${index}: "${actual}" → "${nuevo}"`);
}

function modificarTitulo(index, nuevoTitulo) {
  if (!nodos[index]) { log(`Nodo ${index} no existe. Crealo primero.`); return; }
  const anterior = nodos[index].getAttribute('title');
  nodos[index].setAttribute('title', nuevoTitulo);
  renderizarNodo(index);
  log(`Modificado atributo title del nodo ${index}: "${anterior}" → "${nuevoTitulo}"`);
}
