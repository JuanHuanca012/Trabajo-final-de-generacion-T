// src/App.jsx

import Catalogo from './components/Catalogo';
import './App.css';

function App() {
  

  const peliculasIniciales = [
    { id: 1, titulo: "El Señor de los Anillos", año: 2001, imagen: "https://m.media-amazon.com/images/I/81EBp0vOZZL.jpg" },
    { id: 2, titulo: "La Sociedad de la Nieve", año: 2023, imagen: "https://cloudfront-us-east-1.images.arcpublishing.com/infobae/LASBODC4BVDA7EXLSVSULU3FZQ.jpg" },
    { id: 3, titulo: "Harry Potter", año: 2001, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6_dSKI0oJvtlIBk0Cyw7QBHMFxL9GxzVIHQ&s" },
    { id: 4, titulo: "Avatar", año: 2009, imagen: "https://miro.medium.com/1*zWGSyuGKWgKYu-ZAf5bxiA.jpeg" },
    { id: 5, titulo: "Cars", año: 2006, imagen: "https://m.media-amazon.com/images/M/MV5BNDJiMDE1YTMtNjdjYS00M2RlLWJhOWUtYWU5ODQ0OWQwNTQ0XkEyXkFqcGc@._V1_.jpg" },
    { id: 6, titulo: "Venom: El Último Baile", año: 2024, imagen: "https://m.media-amazon.com/images/M/MV5BMjg1M2RjOTItZDMwNi00ZjFlLThjNWEtZjdjNzY4M2VjNTAyXkEyXkFqcGc@._V1_.jpg" },
  ];

  return (
    <div className="app-container">
      <header>
        <h1>Catalogo de Peliculas</h1>
      </header>
      <main>
        {/* Le pasamos la lista de películas al catálogo */}
        <Catalogo peliculas={peliculasIniciales} />
      </main>
    </div>
  );
}

export default App;