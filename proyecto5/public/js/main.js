const zona = document.getElementById('zona-contenido');

function agregarTarjeta() {
  zona.innerHTML += `
    <div class="tarjeta-inner">
      <h3>📋 Tarjeta de ejemplo</h3>
      <p>Este es un componente tarjeta creado con <strong>innerHTML</strong>. 
      Contiene texto, un título y puede tener cualquier estructura HTML.</p>
      <br>
      <small style="color:#888">Creado en: ${new Date().toLocaleTimeString()}</small>
    </div>`;
}

function agregarAlerta() {
  zona.innerHTML += `
    <div class="alerta-inner">
      ⚠️ Atención: Este es un mensaje de alerta generado dinámicamente con innerHTML. 
      Podés usarlo para mostrar advertencias o información importante.
    </div>`;
}

function agregarTabla() {
  zona.innerHTML += `
    <div class="tabla-inner">
      <table>
        <thead>
          <tr><th>Nombre</th><th>Apellido</th><th>Edad</th><th>Ciudad</th></tr>
        </thead>
        <tbody>
          <tr><td>Juan</td><td>García</td><td>25</td><td>Buenos Aires</td></tr>
          <tr><td>María</td><td>López</td><td>30</td><td>Córdoba</td></tr>
          <tr><td>Carlos</td><td>Martínez</td><td>22</td><td>Rosario</td></tr>
          <tr><td>Ana</td><td>Fernández</td><td>28</td><td>Mendoza</td></tr>
        </tbody>
      </table>
    </div>`;
}

function agregarGaleria() {
  zona.innerHTML += `
    <div class="galeria-inner">
      <img src="https://picsum.photos/seed/g1/300/200" alt="img1">
      <img src="https://picsum.photos/seed/g2/300/200" alt="img2">
      <img src="https://picsum.photos/seed/g3/300/200" alt="img3">
    </div>`;
}

function agregarFormulario() {
  zona.innerHTML += `
    <div class="form-inner">
      <h3>Formulario de contacto</h3>
      <input type="text" placeholder="Tu nombre">
      <input type="email" placeholder="Tu email">
      <input type="text" placeholder="Asunto">
    </div>`;
}

function agregarVideo() {
  zona.innerHTML += `
    <div class="video-inner">
      <iframe 
        src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
        title="Video" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    </div>`;
}

function limpiar() {
  zona.innerHTML = '';
}
