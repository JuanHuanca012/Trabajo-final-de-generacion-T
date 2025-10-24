// src/components/Pelicula.jsx

// Este componente solo se encarga de mostrar una película
// Recibe los datos (titulo, año, imagen) como props.

function Pelicula({ titulo, año, imagen }) {
  return (
    <div className="pelicula-card">
      <img src={imagen} alt={titulo} />
      <h3>{titulo}</h3>
      <p>Año: {año}</p>
    </div>
  );
}

export default Pelicula;