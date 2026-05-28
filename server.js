const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

// Rutas
const tiendas = require('./routes/tiendas');
const usuarios = require('./routes/usuarios');
const envios = require('./routes/envios');
const ventas = require('./routes/ventas');
const comercios = require('./routes/comercios');
const resumen = require('./routes/resumen');

app.use('/tiendas', tiendas);
app.use('/usuarios', usuarios);
app.use('/envios', envios);
app.use('/ventas', ventas);
app.use('/comercios', comercios);
app.use('/resumen', resumen);

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});