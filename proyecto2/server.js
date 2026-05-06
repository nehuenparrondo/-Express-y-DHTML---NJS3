const express = require('express');
const path = require('path');
const app = express();
const PORT = 3002;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Rutas para cada componente
const componentes = ['hover', 'dobleclick', 'teclado', 'focus', 'scroll'];
componentes.forEach(comp => {
  app.get(`/${comp}`, (req, res) => {
    res.sendFile(path.join(__dirname, 'views', `${comp}.html`));
  });
});

app.listen(PORT, () => {
  console.log(`Proyecto 2 corriendo en http://localhost:${PORT}`);
});
