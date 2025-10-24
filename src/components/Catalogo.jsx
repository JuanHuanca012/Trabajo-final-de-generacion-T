import React from 'react';
import Pelicula from './Pelicula';

// Recibe la nueva prop 'onPeliculaClick'
function Catalogo({ peliculas, onPeliculaClick }) {

  if (peliculas.length === 0) {
    return <p className="mensaje-no-resultados">No se encontraron películas.</p>;
  }

  return (
    <div className="catalogo-grid">
      {/* Pasa el objeto 'pelicula' entero y la función 'onPeliculaClick' */}
      {peliculas.map((pelicula) => (
        <Pelicula
          key={pelicula.id}
          pelicula={pelicula} // Pasamos el objeto completo
          onPeliculaClick={onPeliculaClick} // Pasamos la función
        />
      ))}
    </div>
  );
}

export default Catalogo;
