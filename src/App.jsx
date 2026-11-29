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

// función principal de la aplicación
function App() {
  return (
    <div className="app">
      <main>
        {/* cabecera: artista, álbum y barra de progreso */}
        <header className="cabecera">
          <h1>Alejandro Sanz</h1>
          <h2>- Más -</h2>
          <progress value="30" max="100"></progress>
        </header>

        {/* vídeo a la izquierda, texto a la derecha */}
        <section className="presentacion">
          <img src={alejandroSanz} />

          <div className="texto">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.</p>
            <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.</p>
            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.</p>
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
        <BarraBusqueda />

        {/* carrusel de imágenes */}
        <Carrusel imagenes={imagenesCarrusel} />

      </main>

      {/* barra de navegación inferior */}
      <BarraNav botones={botonesNav} />

    </div>
  );
}

export default App;