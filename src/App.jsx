import { useState } from 'react';
import './App.css';

// importar los componentes
import Reproduccion from './componentes/Reproduccion';
import Checkbox from './componentes/Checkbox';
import BarraBusqueda from './componentes/BarraBusqueda';
import Carrusel from './componentes/Carrusel';
import BarraNav from './componentes/BarraNav';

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

// importar las fotos de los artistas
import alejandroSanz from './assets/alejandro-sanz.png';
import davidBisbal from './assets/david-bisbal.png';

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

// lista de artistas con sus respectivos datos
const artistas = {
  sanz: { nombre: 'Alejandro Sanz', foto: alejandroSanz, album: 'Más', informacion: 'Alejandro Sánchez Pizarro, conocido artísticamente como Alejandro Sanz, es un cantautor y compositor español.\nHa vendido más de 25 millones de discos en todo el mundo y ha ganado 24 Grammys Latinos y 4 Grammys estadounidenses.\nAlejandro Sanz. (2026, 29 de noviembre). En Wikipedia.'},
  bisbal: { nombre: 'David Bisbal', foto: davidBisbal, album: 'Corazón Latino', informacion: 'David Bisbal Ferre, más conocido como David Bisbal, es un cantante y compositor español de música pop.\nEn la década de los 2000, adquirió fama como artista al participar en la primera edición de Operación Triunfo.\nDavid Bisbal. (2026, 29 de noviembre). En Wikipedia.' },
};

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
        {/* cabecera: artista, álbum y barra de progreso */}
        <header className="cabecera">
          <h1>{artista.nombre}</h1>
          <h2>- {artista.album} -</h2>
          <progress value="30" max="100"></progress>
        </header>

        {/* imagen a la izquierda, texto a la derecha */}
        <section className="presentacion">
          <img src={artista.foto} alt={artista.nombre} />

          <div className="texto">
            <p>{artista.informacion}</p>
          </div>
        </section>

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