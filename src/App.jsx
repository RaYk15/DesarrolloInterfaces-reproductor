import './App.css'

function App() {
  return (
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Alejandro Sanz - Más</title>
    </head>
    <body>
      <div class="app">
        <main>

          <header class="cabecera">
            <h1>Alejandro Sanz</h1>
            <h2>- Más -</h2>
            <progress value="30" max="100"></progress>
          </header>

          <section class="presentacion">
            <video controls poster="https://placehold.co/300x300?text=Foto">
              <source src="video.mp4" type="video/mp4" />
              Tu navegador no soporta vídeo.
            </video>

            <div class="texto">
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.</p>
              <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.</p>
              <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.</p>
            </div>
          </section>

          <section class="reproductor">
            <input type="range" class="progreso-cancion" min="0" max="100" value="40" aria-label="Progreso de la canción" />
            <button aria-label="Anterior">⏪</button>
            <button aria-label="Reproducir">▶️</button>
            <button aria-label="Siguiente">⏩</button>
            <label class="volumen">
              🔊
              <input type="range" min="0" max="100" value="50" aria-label="Volumen" />
            </label>
          </section>

          <fieldset class="opciones">
            <div class="columna">
              <label><input type="checkbox" /> not selected</label>
              <label><input type="checkbox" checked /> selected</label>
              <label><input type="checkbox" class="indeterminado" /> indeterminate</label>
            </div>
            <div class="columna">
              <label><input type="checkbox" /> not selected</label>
              <label><input type="checkbox" checked /> selected</label>
              <label><input type="checkbox" class="indeterminado" /> indeterminate</label>
            </div>
          </fieldset>

          <form class="buscador" role="search">
            <input type="search" placeholder="🔍 Alejandro Sanz" />
          </form>

          <ul class="carrusel">
            <li class="lejos izq">🤗</li>
            <li class="lejos izq">😱</li>
            <li class="cerca izq">😆</li>
            <li class="centro">🤠</li>
            <li class="cerca dch">😈</li>
            <li class="lejos dch">🥸</li>
            <li class="lejos dch">😵</li>
          </ul>

        </main>

        <nav class="navegacion">
          <button aria-label="Inicio">🏠</button>
          <button aria-label="Ventanas">⬜</button>
          <button aria-label="Menú">☰</button>
        </nav>

      </div>
    </body>
    </html>
  )
}

export default App
