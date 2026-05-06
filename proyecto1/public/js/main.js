const colores = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#c77dff', '#ff9a3c'];
let colorIndex = 0;
const imagenes = [
  'https://picsum.photos/seed/dom1/300/200',
  'https://picsum.photos/seed/dom2/300/200',
  'https://picsum.photos/seed/dom3/300/200'
];
let imagenIndex = 0;
const tamanios = [150, 250, 350];
let tamanioIndex = 0;

function quitarPlaceholder() {
  const ph = document.querySelector('.placeholder');
  if (ph) ph.remove();
}

function agregarH1() {
  if (document.getElementById('mi-h1')) return;
  quitarPlaceholder();
  const h1 = document.createElement('h1');
  h1.id = 'mi-h1';
  h1.textContent = 'Hola DOM';
  document.getElementById('zona-dom').appendChild(h1);
}

function cambiarTextoH1() {
  const h1 = document.getElementById('mi-h1');
  if (!h1) { alert('Primero agregá el H1'); return; }
  h1.textContent = 'Chau DOM';
}

function cambiarColorH1() {
  const h1 = document.getElementById('mi-h1');
  if (!h1) { alert('Primero agregá el H1'); return; }
  h1.style.color = colores[colorIndex % colores.length];
  colorIndex++;
}

function agregarImagen() {
  if (document.getElementById('mi-imagen')) return;
  quitarPlaceholder();
  const img = document.createElement('img');
  img.id = 'mi-imagen';
  img.src = imagenes[0];
  img.alt = 'Imagen DOM';
  img.width = 250;
  document.getElementById('zona-dom').appendChild(img);
}

function cambiarImagen() {
  const img = document.getElementById('mi-imagen');
  if (!img) { alert('Primero agregá la imagen'); return; }
  imagenIndex = (imagenIndex + 1) % imagenes.length;
  img.src = imagenes[imagenIndex];
}

function cambiarTamanioImagen() {
  const img = document.getElementById('mi-imagen');
  if (!img) { alert('Primero agregá la imagen'); return; }
  tamanioIndex = (tamanioIndex + 1) % tamanios.length;
  img.width = tamanios[tamanioIndex];
}
