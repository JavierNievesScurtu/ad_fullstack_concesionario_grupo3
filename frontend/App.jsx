// AQUÍ VA EL CÓDIGO DE NUESTRA APLICACIÓN EN EL FRONTEND
//----------------------------------------------------------    

import { useEffect, useState } from 'react';
import { getCoches, deleteCoche, createCoche, buscarCoches, registrarVenta } from './api';

function App() {
  const [coches, setCoches] = useState([]);
  const [nuevoCoche, setNuevoCoche] = useState({ marca: '', modelo: '', precio: '', stock: '' });
  
  // estado para la barra de búsqueda
  const [terminoBusqueda, setTermoBusqueda] = useState('');

  useEffect(() => {
    cargarCoches();
  }, []);

  const cargarCoches = async () => {
    const res = await getCoches();
    setCoches(res.data);
  };

  // función para buscar coches por marca
  const handleBuscar = async (e) => {
    const valor = e.target.value;
    setTermoBusqueda(valor);
    // si no hay nada escrito, cargamos todos. Si hay algo, filtramos.
    const res = await buscarCoches({ marca: valor });
    setCoches(res.data);
  };

  // función para registrar una venta 
  const handleVenta = async (cocheId) => {
    const clienteNombre = window.prompt("Introduce el nombre del cliente:");
    if (!clienteNombre) return;

    try {
      // enviamos los datos al backend (metodo POST /api/ventas)
      await registrarVenta({
        cliente_id: "65c12345678901234567890a", 
        coche_id: cocheId,
        metodo_pago: "Tarjeta"
      });
      alert("venta realizada correctamente");
      cargarCoches(); // Recargamos para ver que el stock ha bajado
    } catch (error) {
      alert("Error en la venta: " + error.response.data.mensaje);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCoche(nuevoCoche);
      setNuevoCoche({ marca: '', modelo: '', precio: '', stock: '' });
      cargarCoches(); 
    } catch (error) {
      alert("Error al añadir: " + error.response.data.mensaje);
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm("¿Seguro que quieres borrarlo?")) {
      await deleteCoche(id);
      cargarCoches();
    }
  };

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-center">Gestión de Concesionario</h1>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md mb-6 max-w-2xl mx-auto flex gap-4 flex-wrap justify-center border border-gray-200">
        <input className="border p-2 rounded" placeholder="Marca" value={nuevoCoche.marca} onChange={e => setNuevoCoche({...nuevoCoche, marca: e.target.value})} required />
        <input className="border p-2 rounded" placeholder="Modelo" value={nuevoCoche.modelo} onChange={e => setNuevoCoche({...nuevoCoche, modelo: e.target.value})} required />
        <input className="border p-2 rounded" type="number" placeholder="Precio" value={nuevoCoche.precio} onChange={e => setNuevoCoche({...nuevoCoche, precio: e.target.value})} required />
        <input className="border p-2 rounded" type="number" placeholder="Stock" value={nuevoCoche.stock} onChange={e => setNuevoCoche({...nuevoCoche, stock: e.target.value})} required />
        <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-700">Añadir Coche</button>
      </form>

      <div className="max-w-2xl mx-auto mb-10">
        <input 
          type="text" 
          placeholder="Buscar por marca" 
          className="w-full p-3 border rounded-lg shadow-sm"
          value={terminoBusqueda}
          onChange={handleBuscar} 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {coches.map(coche => (
          <div key={coche._id} className="bg-white p-5 rounded-xl shadow-lg border border-gray-200">
            <h2 className="text-xl font-semibold">{coche.marca} {coche.modelo}</h2>
            <p className="text-blue-600 font-bold text-lg">{coche.precio}€</p>
            <p className="text-gray-500">Stock disponible: {coche.stock}</p>
            
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={() => handleVenta(coche._id)} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">🛒 Vender</button>
              <button className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500">Editar</button>
              <button onClick={() => handleEliminar(coche._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;