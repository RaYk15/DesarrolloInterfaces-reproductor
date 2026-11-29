import { useState } from 'react';
import './App.css';

// importar los componentes
import Reproduccion from './componentes/Reproduccion';
import Checkbox from './componentes/Checkbox';
import BarraBusqueda from './componentes/BarraBusqueda';
import Carrusel from './componentes/Carrusel';
import BarraNav from './componentes/BarraNav';
import FichaArtista from './componentes/FichaArtista';

// importar las imágenes del carrusel
import emojiAlien from './assets/alien-emoji.png';
import emoijCowboy from './assets/cowboy-emoji.png';
import emojiLaughing from './assets/laughing-emoji.png';
import emojiScared from './assets/scared-emoji.png';
import emojiHug from './assets/hugging-emoji.png';

// importar iconos para la barra de navegación
import iconoInicio from './assets/home-svgrepo-com.svg';
import iconoVentanas from './assets/rectangle-svgrepo-com.svg';
import iconoMenu from './assets/menu-svgrepo-com.svg';

// importar artistas
import { artistas } from './datos/artistas';

// estados iniciales de cada columna de checkboxes
const opciones = ['vacio', 'marcado', 'indeterminado'];

// lista de imágenes para el carrusel
const imagenesCarrusel = [
  { src: emojiAlien, alt: 'Emoji Alien' },
  { src: emoijCowboy, alt: 'Emoji Cowboy' },
  { src: emojiLaughing, alt: 'Emoji Riéndose' },
  { src: emojiScared, alt: 'Emoji Asustado' },
  { src: emojiHug, alt: 'Emoji Abrazo' },
];

// lista de botones para la barra de navegación
const botonesNav = [
  { icono: iconoInicio, nombre: 'Inicio' },
  { icono: iconoVentanas, nombre: 'Ventanas' },
  { icono: iconoMenu, nombre: 'Menú' },
];

// función principal de la aplicación
function App() {
  // el artista que se muestra empieza siendo Alejandro Sanz
  const [artista, setArtista] = useState(artistas.sanz);

  // el botón del centro de la barra de navegación cambia a Bisbal, el de la casa vuelve a Alejandro Sanz
  function cambiarSeccion(nombre) {
    if (nombre === 'Ventanas') setArtista(artistas.bisbal);
    if (nombre === 'Inicio') setArtista(artistas.sanz);
  }

  return (
    <div className="app">
      <main>
        <FichaArtista {...artista} />

        {/* reproductor de audio */}
        <Reproduccion />

        {/* checkboxes: dos columnas iguales */}
        <fieldset className="opciones">
          {[1, 2].map((columna) => (
            <div className="columna" key={columna}>
              {opciones.map((o) => (
                <Checkbox key={o} estadoInicial={o} />
              ))}
            </div>
          ))}
        </fieldset>

        {/* buscador */}
        <BarraBusqueda artista={artista.nombre} />

        {/* carrusel de imágenes */}
        <Carrusel imagenes={imagenesCarrusel} />

      </main>

      {/* barra de navegación inferior */}
      <BarraNav botones={botonesNav} alPulsar={cambiarSeccion} />

    </div>
  );
}

export default App;