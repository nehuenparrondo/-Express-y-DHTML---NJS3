const express = require('express');
const path = require('path');
const app = express();
const PORT = 3005;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Proyecto 5 corriendo en http://localhost:${PORT}`);
});
