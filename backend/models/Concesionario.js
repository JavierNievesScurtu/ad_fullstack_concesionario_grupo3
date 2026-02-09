// Importamos mongoose para definir el esquema (Crear "objeto" Coche)
const mongoose = require('mongoose');

// Definimos el objeto(esquema) Concesionario
const concesionarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    ubicacion: { type: String, required: true },
    CIF: { type: String, required: true, unique: true }
});
// Exportamos el Concesionario
module.exports = mongoose.model('Concesionario', concesionarioSchema);