// src/components/Pelicula.jsx

// 1. Ya no necesitamos 'useState' aquí.
import React from 'react';

// 2. Recibimos el objeto 'pelicula' completo y la función
function Pelicula({ pelicula, onPeliculaClick }) {
  
  // 3. Desestructuramos el objeto para usarlo fácil
  const { titulo, año, imagen } = pelicula;

  // 4. Esta función ahora llama a la prop 'onPeliculaClick'
  //    y le pasa el objeto 'pelicula' completo
  const manejarClic = () => {
    onPeliculaClick(pelicula);
  };

  return (
    // 5. El onClick ahora llama a 'manejarClic'
    <div className="pelicula-card" onClick={manejarClic}>
      
      <img src={imagen} alt={titulo} />
      <h3>{titulo}</h3>
      
      
      {/* 6. Eliminamos la info adicional de aquí,
           porque ahora se mostrará en el Modal */}
      
    </div>
  );
}

export default Pelicula;