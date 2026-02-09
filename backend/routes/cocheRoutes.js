// AQUI DEFINIMOS LAS RUTAS PARA LOS COCHES, INCLUYENDO LA RUTA POST PARA 
// INSERTAR UN NUEVO COCHE Y LA RUTA GET PARA OBTENER TODOS LOS COCHES

// Importamos express y el modelo de Coche
const express = require('express');
const router = express.Router();
const Coche = require('../models/Concesionario');

// Post para insertar un nuevo coche 
router.post('/', async (req, res) => {
    try {
        // nos aseguramos de que el precio sea mayor a 0
        if (req.body.precio <= 0) {
            return res.status(400).json({ mensaje: "El precio debe ser mayor que 0" });
        }
        
        // Creamos un nuevo coche con los datos del cuerpo de la solicitud y lo guardamos en la base de datos
        const nuevoCoche = new Coche(req.body);
        await nuevoCoche.save();
        res.status(201).json(nuevoCoche);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
});

// metodo para actualizar el precio o stock de un coche
router.put('/:id', async (req, res) => {
    try {
        // Buscamos por ID y actualizamos con los datos que vengan en el cuerpo (req.body)
        const cocheActualizado = await Coche.findByIdAndUpdate(
            req.params.id, 
            req.body, 
             // esto nos sirve para que nos devuelva el coche ya modificado, no el antiguo
            { new: true, runValidators: true }
        );

        if (!cocheActualizado) {
            return res.status(404).json({ mensaje: "Coche no encontrado" });
        }

        // si todo ha salido bien, devolvemos el coche actualizado en formato JSON
        res.json(cocheActualizado);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
});

// metodo para borrar un coche del inventario 
router.delete('/:id', async (req, res) => {
    try {
        // Buscamos el coche por su ID y lo eliminamos de la base de datos
        const cocheEliminado = await Coche.findByIdAndDelete(req.params.id);
        
        if (!cocheEliminado) {
            return res.status(404).json({ mensaje: "Coche no encontrado" });
        }
        
        // Devolvemos un mensaje si se ha eliminado biebn el coche
        res.json({ mensaje: "Vehículo eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// metodo get para obtener todos los coches 
router.get('/', async (req, res) => {
    try {
        // Buscamos todos los coches en la base de datos y los devolvemos en Json
        const coches = await Coche.find();
        res.json(coches);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// metodo GET para buscar coches con varios filtros (stock, precio máximo, marca)
router.get('/search', async (req, res) => {
    try {
        // recibimos los filtros de precio_max y marca desde los query params de la solicitud
        const { precio_max, marca } = req.query;

        // creamos un filtro que al principio solo filtra coches con stock mayor a 0
        // $gt es para MongoDB como >
        let filtro = { stock: { $gt: 0 } }; 


        // si se ha recibimos un precio_max, lo añadimos a nuestro filtro
        // $lt es para MongoDB como <
        if (precio_max) filtro.precio = { $lte: Number(precio_max) };

        // si se ha recibido una marca, la añadimos atmbién al filtro
        if (marca) filtro.marca = marca;

        // buscamos los coches que pasan el filtro que acabamos de crear y los devolvemos en formato JSON
        const coches = await Coche.find(filtro);
        res.json(coches);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

module.exports = router;