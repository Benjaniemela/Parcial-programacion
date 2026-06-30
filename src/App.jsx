import { useState, useEffect } from 'react';
import api from './services/api';
import LibroList from './components/libros/LibroList';
import LibroDetail from './components/libros/LibroDetail';
import TallerList from './components/talleres/TallerList';
import TallerDetail from './components/talleres/TallerDetail';
import './App.css';

function App() {
  // Estados para libros
  const [libros, setLibros] = useState([]);
  const [libroSeleccionado, setLibroSeleccionado] = useState(null);






  
  // Estados para talleres
  const [talleres, setTalleres] = useState([]);
  const [tallerSeleccionado, setTallerSeleccionado] = useState(null);







  
  // Estados globales
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);









  //cargar listas
  useEffect(() => {
    cargarDatosIniciales();
  }, []);

  const cargarDatosIniciales = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [resLibros, resTalleres] = await Promise.all([
        api.get('/libros'),
        api.get('/talleres')
      ]);
      
      if (resLibros.data.estado) setLibros(resLibros.data.data);
      if (resTalleres.data.estado) setTalleres(resTalleres.data.data);
    } catch (err) {
      setError('Error al conectar con el servidor');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectLibro = async (id) => {
    try {
      const res = await api.get(`/libros/${id}`);
      if (res.data.estado) setLibroSeleccionado(res.data.data);
    } catch (err) {
      console.error('Error al obtener detalle del libro:', err);
    }
  };

  const handleSelectTaller = async (id) => {
    try {
      const res = await api.get(`/talleres/${id}`);
      if (res.data.estado) setTallerSeleccionado(res.data.data);
    } catch (err) {
      console.error('Error al obtener detalle del taller:', err);
    }
  };

  if (loading) {
    return <div className="app loading"><p>Cargando datos</p></div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Centro Cultural Benja Niemela</h1>
        <p>Biblioteca y Talleres</p>
      </header>

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={cargarDatosIniciales}>Reintentar</button>
        </div>
      )}

      <main className="app-content">
        {   }
        <section className="seccion">
          <LibroList libros={libros} onSelect={handleSelectLibro} />
          <LibroDetail libro={libroSeleccionado} />
        </section>

        {/* SECCIÓN TALLERES */}
        <section className="seccion">
          <TallerList talleres={talleres} onSelect={handleSelectTaller} />
          <TallerDetail taller={tallerSeleccionado} />
        </section>
      </main>
    </div>
  );
}

export default App;