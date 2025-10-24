// src/components/Modal.jsx

import React from 'react';

/* Recibe dos props:
  1. 'pelicula': El objeto de la película que debe mostrar.
  2. 'onClose': La función que debe ejecutar para cerrarse.
*/
function Modal({ pelicula, onClose }) {
  return (
    // El fondo oscuro
    <div className="modal-overlay" onClick={onClose}>
      
      {/* El contenido de la ventana */}
      {/* Usamos e.stopPropagation() para evitar que un clic
          en la ventana la cierre accidentalmente */}
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        {/* Botón de cerrar */}
        <button className="modal-close" onClick={onClose}>X</button>
        
        <img src={pelicula.imagen} alt={pelicula.titulo} className="modal-imagen" />
        
        <div className="modal-info">
          <h2>{pelicula.titulo}</h2>
          <p><strong>Año: </strong> {pelicula.año}</p>
          <p><strong>Director: </strong> {pelicula.director}</p>
          <p><strong>Duración: </strong> {pelicula.duracion}</p>
          {/* Aquí puedes agregar una sinopsis si la tuvieras */}
        </div>
      </div>

    </div>
  );
}

export default Modal;