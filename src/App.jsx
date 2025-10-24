// src/App.jsx

import { useState } from 'react';
import Catalogo from './components/Catalogo';
import Modal from './components/Modal'; 
import './App.css';

function App() {
  
 
  const peliculasIniciales = [
    { 
      id: 1, 
      titulo: "El Señor de los Anillos", 
      año: 2001, 
      director: "Peter Jackson", 
      duracion: "178 min", 
      imagen: "https://m.media-amazon.com/images/I/81EBp0vOZZL.jpg" 
    },
    { 
      id: 2, 
      titulo: "La Sociedad de la Nieve", 
      año: 2023, 
      director: "J.A. Bayona", 
      duracion: "144 min", 
      imagen: "https://cloudfront-us-east-1.images.arcpublishing.com/infobae/LASBODC4BVDA7EXLSVSULU3FZQ.jpg" 
    },
    { 
      id: 3, 
      titulo: "Harry Potter", 
      año: 2001, 
      director: "Chris Columbus", 
      duracion: "152 min", 
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6_dSKI0oJvtlIBk0Cyw7QBHMFxL9GxzVIHQ&s" 
    },
    { 
      id: 4, 
      titulo: "Avatar", 
      año: 2009, 
      director: "James Cameron", 
      duracion: "162 min", 
      imagen: "https://miro.medium.com/1*zWGSyuGKWgKYu-ZAf5bxiA.jpeg" 
    },
    { 
      id: 5, 
      titulo: "Cars", 
      año: 2006, 
      director: "John Lasseter", 
      duracion: "117 min", 
      imagen: "https://m.media-amazon.com/images/M/MV5BNDJiMDE1YTMtNjdjYS00M2RlLWJhOWUtYWU5ODQ0OWQwNTQ0XkEyXkFqcGc@._V1_.jpg" 
    },
    { 
      id: 6, 
      titulo: "Venom: El Último Baile", 
      año: 2024, 
      director: "Kelly Marcel", 
      duracion: "90 min", 
      imagen: "https://m.media-amazon.com/images/M/MV5BMjg1M2RjOTItZDMwNi00ZjFlLThjNWEtZjdjNzY4M2VjNTAyXkEyXkFqcGc@._V1_.jpg" 
    },
    { 
      id: 8, 
      titulo: "Oppenheimer", 
      año: 2023, 
      director: "Christopher Nolan", 
      duracion: "180 min", 
      imagen: "https://m.media-amazon.com/images/M/MV5BNTFlZDI1YWQtMTVjNy00YWU1LTg2YjktMTlhYmRiYzQ3NTVhXkEyXkFqcGc@._V1_.jpg" 
    },
    { 
      id: 9, 
      titulo: "Dune: Parte Dos", 
      año: 2024, 
      director: "Denis Villeneuve", 
      duracion: "166 min", 
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgIBpfvIz3YVeeWC5Df1K811fIYqEA721IHw&s" 
    },
    { 
      id: 10, 
      titulo: "Spider-Man: Spider-Verso", 
      año: 2023, 
      director: "Joaquim Dos Santos (et al.)", 
      duracion: "140 min", 
      imagen: "https://m.media-amazon.com/images/S/pv-target-images/19f809cfc67e0ea4b501d57c7946288a0986c0bac60734c1e68221e46f4bb08c.jpg" 
    }
  ];
  // ==========================================================

  const [filtro, setFiltro] = useState("");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [peliculaActual, setPeliculaActual] = useState(null);

  const manejarCambioInput = (evento) => {
    setFiltro(evento.target.value);
  };

  const peliculasFiltradas = peliculasIniciales.filter((pelicula) => 
    pelicula.titulo.toLowerCase().includes(filtro.toLowerCase())
  );

  const abrirModal = (pelicula) => {
    setPeliculaActual(pelicula); 
    setModalAbierto(true);      
  };

  const cerrarModal = () => {
    setModalAbierto(false);     
    setPeliculaActual(null);  
  };

  return (
    <div className="app-container">
      <header>
        <h1>Catalogo de Peliculas</h1>
        <div className="filtro-container">
          <input 
            type="text" 
            placeholder="Buscar por título..."
            className="filtro-input"
            value={filtro}
            onChange={manejarCambioInput}
          />
        </div>
      </header>
      <main>
        <Catalogo 
          peliculas={peliculasFiltradas} 
          onPeliculaClick={abrirModal} 
        />
      </main>
      <footer>
        <p>Proyecto Final - Generación T</p>
      </footer>
      
      {modalAbierto && (
        <Modal 
          pelicula={peliculaActual} 
          onClose={cerrarModal} 
        />
      )}

    </div>
  );
}

export default App;
