// AQUÍ DEFINIMOS LAS FUNCIONES PARA HACER LAS PETICIONES AL BACKEND DESDE EL FRONTEND

// importamos axios para hacer las peticiones HTTP al backend
import axios from 'axios';

// creamos una instancia de axios con la URL base de nuestro backend para no tener que escribirla cada vez
const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// exportamos los métodos para cada una de las operaciones que queremos hacer desde el frontend
export const getCoches = () => API.get('/coches');
export const createCoche = (coche) => API.post('/coches', coche);
export const deleteCoche = (id) => API.delete(`/coches/${id}`);
export const updateCoche = (id, data) => API.put(`/coches/${id}`, data);
export const buscarCoches = (filtros) => API.get('/coches/search', { params: filtros });
export const registrarVenta = (venta) => API.post('/ventas', venta);