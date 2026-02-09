// Importamos mongoose para definir el esquema (Crear "objeto" Cliente)
const mongoose = require('mongoose');

// Definimos el objeto(esquema) Cliente
const clienteSchema = new mongoose.Schema({
    dni: { type: String, required: true, unique: true },
    nombre: { type: String, required: true },
    email: { type: String, required: true },
    telefono: { type: String }
});

// Exportamos el Cliente
module.exports = mongoose.model('Cliente', clienteSchema);