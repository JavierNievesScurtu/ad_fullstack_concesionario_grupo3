// Importamos mongoose para definir el esquema (Crear "objeto" Venta)
const mongoose = require('mongoose');

// Definimos el objeto(esquema) Venta
const ventaSchema = new mongoose.Schema({
    fecha: { type: Date, default: Date.now },
    cliente_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Cliente', required: true },
    coche_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Coche', required: true },
    precio_final: { type: Number, required: true }, // Esto es el Snapshot que pide el profe
    metodo_pago: { type: String, enum: ['Efectivo', 'Tarjeta', 'Financiado'], required: true }
});

// Exportamos la Venta
module.exports = mongoose.model('Venta', ventaSchema);