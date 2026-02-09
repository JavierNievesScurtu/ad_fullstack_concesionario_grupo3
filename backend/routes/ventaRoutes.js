// AQUÍ DEFINIMOS LAS RUTAS PARA LAS VENTAS, INCLUYENDO LA RUTA POST PARA 
// REGISTRAR UNA VENTA Y LA RUTA GET PARA OBTENER EL HISTORIAL DE VENTAS

// Importamos express, el modelo de Venta y el modelo de Coche 
// para poder crear una venta y actualizar el stock del coche
const express = require('express');
const router = express.Router();
const Venta = require('../models/Venta');
const Coche = require('../models/Concesionario');

// metodo para mostrar el historial de ventas 
router.get('/historial', async (req, res) => {
    try {
        
        // Guardamos las ventas con los datos del cliente y del coche relacionados gracias al metodoo .populate()
        const ventas = await Venta.find()

            // .pupulate() nos permite traer los datos relacionados de otras colecciones. 
            // En este caso traemos el nombre del cliente y el modelo del coche para 
            // mostrar el historial de ventas mejor
            .populate('cliente_id', 'nombre') 
            .populate('coche_id', 'modelo');

        // Devolvemos el historial de ventas en formato JSON
        res.json(ventas);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// metodo para registrar una nueva venta 
router.post('/', async (req, res) => {
    try {
        // recibimos el cliente_id, coche_id y metodo_pago desde el cuerpo de la solicitud
        const { cliente_id, coche_id, metodo_pago } = req.body;

        // Guardamos el coche que se quiere vender para ver si existe y tiene stock
        const coche = await Coche.findById(coche_id);
        
        if (!coche || coche.stock <= 0) {
            return res.status(400).json({ mensaje: "Este vehículo no tiene stock disponible" });
        }

        // creamos la venta usando el precio actual del coche 
        const nuevaVenta = new Venta({
            cliente_id,
            coche_id,
            // guardamos el precio de HOY
            precio_final: coche.precio, 
            metodo_pago
        });

        // restamos 1 al stock del coche y lo guardamos en la base de datos
        coche.stock -= 1;
        await coche.save();

        // guardamos la venta
        await nuevaVenta.save();

        // devolvemos la venta registrada en formato JSON
        res.status(201).json(nuevaVenta);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});


module.exports = router;