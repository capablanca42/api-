const express = require('express');
const app = express();
const port = 3000;

// Tu primer "endpoint"
app.get('/', (req, res) => {
  res.send('¡Hola Mundo! Esta es mi API.');
});

// Enciende el servidor
app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});