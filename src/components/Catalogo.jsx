// src/components/Catalogo.jsx

import Pelicula from './Pelicula';

// Este componente recibe la lista de películas
// y usa .map() para crear un componente <Pelicula> por cada una.

function Catalogo({ peliculas }) {
  return (
    <div className="catalogo-grid">
      {peliculas.map((pelicula) => (
        <Pelicula
          key={pelicula.id}
          titulo={pelicula.titulo}
          año={pelicula.año}
          imagen={pelicula.imagen}
        />
      ))}
    </div>
  );
}

export default Catalogo;