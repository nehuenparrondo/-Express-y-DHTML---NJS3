# Trabajos Prácticos — Express + DHTML

## ¿Cómo instalar Node.js?
1. Ir a https://nodejs.org y descargar la versión **LTS**
2. Instalar con las opciones por defecto
3. Verificar abriendo una terminal y escribiendo: `node -v` y `npm -v`

---

## Estructura de proyectos

```
proyectos/
├── proyecto1/   → Manipulación básica del DOM (H1, imagen)
├── proyecto2/   → Navegación entre 5 componentes con distintos eventos
├── proyecto3/   → Contar hijos de nodos mediante pulsado
├── proyecto4/   → Crear y modificar nodos <a>
├── proyecto5/   → Agregar elementos con innerHTML
└── proyecto6/   → Formulario de registro dinámico
```

---

## ¿Cómo ejecutar cada proyecto?

Abrir una terminal, ir a la carpeta del proyecto y ejecutar:

```bash
cd proyecto1
npm install
node server.js
```

Luego abrir el navegador en la URL indicada.

| Proyecto | Puerto | URL                    |
|----------|--------|------------------------|
| 1        | 3001   | http://localhost:3001  |
| 2        | 3002   | http://localhost:3002  |
| 3        | 3003   | http://localhost:3003  |
| 4        | 3004   | http://localhost:3004  |
| 5        | 3005   | http://localhost:3005  |
| 6        | 3006   | http://localhost:3006  |

---

## Descripción de cada proyecto

### Proyecto 1 — Manipulación del DOM
Botones que permiten:
- Agregar un H1 con "Hola DOM"
- Cambiar su texto a "Chau DOM"
- Cambiar su color
- Agregar una imagen
- Cambiar la imagen
- Cambiar el tamaño de la imagen

### Proyecto 2 — Eventos DHTML
Página index con navegación hacia 5 componentes:
- Hover (mouseover/mouseout)
- Doble click (dblclick)
- Teclado (keyup)
- Focus y Blur
- Scroll

### Proyecto 3 — Contar hijos
Basado en el proyecto 2, al pulsar un componente muestra cuántos hijos directos tiene su contenido.

### Proyecto 4 — Nodos `<a>`
- Crea 5 nodos `<a>` con href, title y target
- Botones para modificar atributos (href, texto, target, title)
- Muestra en pantalla el atributo modificado y el cambio realizado

### Proyecto 5 — innerHTML
Botones que agregan dinámicamente:
- Tarjetas
- Alertas
- Tablas
- Galerías de imágenes
- Formularios
- Embeds de video

### Proyecto 6 — Formulario de registro
Campos: texto (nombre), email, number (edad), radio (género), select (provincia), checkbox (intereses).
Al registrar, muestra los datos dinámicamente en el mismo HTML.
