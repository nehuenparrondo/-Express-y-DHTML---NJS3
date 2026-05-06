function contarHijos(elemento) {
  // Quitar clase activo de todos
  document.querySelectorAll('.componente').forEach(c => c.classList.remove('activo'));
  elemento.classList.add('activo');

  // El primer hijo del componente es el H3, el segundo es el contenido principal
  const contenido = elemento.children[1]; // el elemento HTML dentro del componente
  const cantHijos = contenido.children.length;
  const tipoContenido = contenido.tagName;

  const resultado = document.getElementById('resultado');
  resultado.classList.remove('oculto');
  resultado.innerHTML = `
    El elemento <strong>&lt;${tipoContenido}&gt;</strong> 
    dentro de "<em>${elemento.querySelector('h3').textContent}</em>" 
    tiene <strong>${cantHijos}</strong> hijo(s) directo(s).
  `;
}

function agregarHijo() {
  const lista = document.getElementById('mi-lista');
  const nuevoItem = document.createElement('li');
  nuevoItem.textContent = `Item ${lista.children.length + 1}`;
  lista.appendChild(nuevoItem);
}

function quitarHijo() {
  const lista = document.getElementById('mi-lista');
  if (lista.children.length > 0) {
    lista.removeChild(lista.lastElementChild);
  }
}
