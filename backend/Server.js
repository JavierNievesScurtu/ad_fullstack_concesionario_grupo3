// AQUÍ VA EL CÓDIGO DE NUESTRA APLICACIÓN EN EL BACKEND
//----------------------------------------------------------

// express y mongoose para crear un servidor básico y conectarse a MongoDB Atlas
const express = require('express');
const mongoose = require('mongoose');

// sirve para manejar solicitudes entre diferentes orígenes
const cors = require('cors');

// cargamos variables de entorno desde un archivo .env
require('dotenv').config();

// creamos una instancia de la aplicación Express
const app = express();

// importamos las rutas de coches para usar los metodos definidos en cocheRoutes.js
const cocheRoutes = require('./routes/cocheRoutes');

// importamos las rutas de ventas para usar los metodos definidos en ventaRoutes.js
const ventaRoutes = require('./routes/ventaRoutes');

// Decimos que la app use cors y que pueda interpretar JSON
app.use(cors());
app.use(express.json());
// usamos las rutas importadas para manejar las solicitudes 
// a /api/coches y /api/ventas y a todos los metodos que tienen
app.use('/api/coches', cocheRoutes);
app.use('/api/ventas', ventaRoutes);

// conexión con MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Conectado a MongoDB Atlas'))
    .catch(err => console.error('Error de conexión:', err));

// Para probar que el servidor funciona
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});