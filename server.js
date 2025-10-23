const express = require('express');
const cuentasRoutes = require('./routes/cuentas.routes');

const app = express();
const PORT = 3130;

app.use(express.json());

// Rutas
app.use('/', cuentasRoutes);

// Manejo simple de ruta raíz
app.get('/', (req, res) => {
  res.json({ message: 'API de cuentas - puerto ' + PORT });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint no encontrado' });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
