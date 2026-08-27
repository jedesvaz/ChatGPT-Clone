const express = require('express');
const app = express();
const port = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Endpoint básico - Hola Mundo
app.get('/', (req, res) => {
    res.send('Hola Mundo');
});


// Ruta POST
app.post('/data', (req, res) => {
  console.log('Body recibido:', req.body);
  res.json({
    message: 'Datos recibidos correctamente',
    data: req.body,
  });
});

// Inicia el servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});