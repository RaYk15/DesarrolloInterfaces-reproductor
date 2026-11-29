# Reproductor de música en React

Práctica de la asignatura de Desarrollo de Interfaces: pasar un wireframe de una app móvil de música a una interfaz real hecha con React y Vite.

La app muestra la ficha de un artista (foto, álbum y una pequeña biografía), un reproductor, un buscador, un carrusel de imágenes y una barra de navegación inferior que permite cambiar entre dos artistas: Alejandro Sanz y David Bisbal.

![Captura de la aplicación](./src/assets/CapturaAplicación.PNG)

## Cómo ejecutarlo

Hace falta tener instalado Node.js.

```bash
git clone https://github.com/RaYk15/DesarrolloInterfaces-reproductor.git
cd DesarrolloInterfaces-reproductor
npm install
npm run dev
```

Después, abre la dirección que aparece en la terminal.

## Cómo lo hice

### 1. Del wireframe a HTML

El punto de partida era un wireframe con forma de pantalla de móvil. Antes de tocar React, lo pasé a HTML y CSS planos, sin colores ni diseño, solo la estructura. Así tenía claro qué elementos había y cómo se colocaban:

- El título y el álbum, con una barra de progreso debajo.
- La foto del artista a la izquierda y el texto a la derecha.
- Un reproductor con botones y barras de progreso y de volumen.
- Dos columnas de checkboxes en sus tres estados (sin marcar, marcado e indeterminado).
- Una barra de búsqueda.
- Un carrusel con efecto 3D, donde la imagen del centro es la más grande.
- Una barra de navegación abajo.

Casi toda la colocación está hecha con flexbox, y el contenedor principal tiene un ancho máximo de 400 px para que se vea como la pantalla de un móvil.

### 2. Dividirlo en componentes

Con el HTML ya hecho, separé en componentes las partes que tenían lógica propia o que se repetían. Cada componente vive en su propio archivo dentro de `src/componentes/` y lleva al principio un comentario que explica qué hace y qué props recibe.

| Componente | Qué hace | Props (valor por defecto) |
|---|---|---|
| `FichaArtista` | Cabecera con nombre, álbum y barra de progreso, más la foto y la biografía | `nombre` (`'Alejandro Sanz'`), `album` (`'Más'`), `foto` (foto de Alejandro Sanz), `informacion` |
| `Reproduccion` | Botones de retroceder, play/pausa y avanzar, barra de progreso y volumen | No recibe props |
| `Checkbox` | Un checkbox cuyo texto cambia según su estado; admite el estado indeterminado | `estadoInicial` (`'vacio'`) |
| `BarraBusqueda` | Campo de búsqueda con el nombre del artista como placeholder | `artista` (`'Buscar'`) |
| `Carrusel` | Carrusel de imágenes con efecto 3D | `imagenes` (`[]`) |
| `TarjetaImagen` | Cada una de las tarjetas del carrusel | `src`, `alt` (`''`), `clase` (`''`), `onClick` |
| `BarraNav` | Barra de navegación inferior | `botones` (`[]`), `alPulsar` (función vacía) |

### 3. Darles vida con `useState`

La primera versión solo era estructura y nada respondía. Después fui añadiendo useState a los componentes donde algo tenía que cambiar cuando el usuario hacía algo:

- **Reproductor:** guarda si está sonando, por dónde va la canción y el volumen. El botón cambia entre play y pausa, los botones de avanzar y retroceder mueven el progreso de 10 en 10 (sin pasar de 0 ni de 100), y si el volumen llega a 0, el icono cambia al de silencio. De momento es solo la interfaz: no reproduce audio de verdad.
- **Checkbox:** cada uno recuerda su estado, y el texto cambia según esté marcado o no. El estado *indeterminado* no se puede poner desde HTML, así que se usa `useRef` para acceder al `<input>` real y `useEffect` para activarlo una vez pintado. Al hacer clic en uno indeterminado, pasa a marcado, igual que en cualquier checkbox normal.
- **Carrusel:** solo guarda qué imagen está en el centro. El tamaño y el giro de las demás se calculan según lo lejos que estén de esa posición, así que al pulsar una imagen, todo el carrusel se recoloca solo, con una transición suave.
- **Barra de navegación:** recuerda qué botón está activo y lo resalta.

### 4. Imágenes e iconos en lugar de emojis

Al principio los iconos y las imágenes del carrusel eran emojis. Los cambié por iconos SVG y PNG guardados en `src/assets` e importados desde los componentes.

Para que los componentes se pudieran reutilizar en otros proyectos, el `Carrusel` y la `BarraNav` no saben qué imágenes muestran: reciben la lista por props desde `App.jsx`. En cambio, los iconos del reproductor sí están dentro de `Reproduccion`, porque un reproductor siempre lleva play, pausa, etc.

### 5. Cambiar de artista

Lo siguiente fue poder cambiar de artista desde la barra de navegación. El artista que se muestra es un `useState` de `App`, pero los botones están dentro de `BarraNav`. Para conectarlos, `App` le pasa a la barra una función por props (`alPulsar`), y la barra la llama con el nombre del botón pulsado.

- El botón de la casa muestra a Alejandro Sanz.
- El botón del centro muestra a David Bisbal.

Al cambiar el estado, React vuelve a pintar `FichaArtista` y el placeholder del buscador con los datos del nuevo artista.

### 6. Props con valores por defecto y datos separados

Por último, reorganicé el código para que el cambio de cantante no obligue a tocar ningún componente:

- **La cabecera y la ficha del artista pasaron a ser un componente, `FichaArtista`**, que recibe la imagen, el título, el álbum y la información como props.
- **Todas las props tienen valores por defecto:** `function FichaArtista({ nombre = 'Alejandro Sanz', ... })`. Si no se le pasa nada (`<FichaArtista />`), el componente muestra a Alejandro Sanz. El resto de componentes también tienen valores por defecto razonables (listas vacías, textos genéricos, etc.) para no romperse si les falta alguna prop.
- **Los datos de los artistas se movieron a un archivo propio**, `src/datos/artistas.js`, que es el único punto donde están.

## Cómo cambiar de cantante o añadir uno nuevo

Todos los datos de los artistas están en `src/datos/artistas.js`. Para añadir uno nuevo:

1. Guarda su foto en `src/assets/`.
2. Impórtala al principio de `src/datos/artistas.js` y añade una entrada al objeto con las mismas claves que los demás:

   ```js
   import fotoNuevo from '../assets/nuevo-artista.png';

   export const artistas = {
       // ...los que ya hay
       nuevo: {
           nombre: 'Nombre del artista',
           foto: fotoNuevo,
           album: 'Nombre del álbum',
           informacion: 'Biografía del artista.',
       },
   };
   ```

3. Para mostrarlo, en `App.jsx` cambia el artista inicial (`useState(artistas.nuevo)`) o asígnalo a un botón dentro de la función `cambiarSeccion`.

No hace falta tocar ningún componente: `FichaArtista` y `BarraBusqueda` muestran lo que reciben.

## Estructura del proyecto

```
src/
├── assets/                 # Fotos de los artistas, imágenes del carrusel e iconos SVG
├── componentes/
│   ├── BarraBusqueda.jsx
│   ├── BarraNav.jsx
│   ├── Carrusel.jsx
│   ├── Checkbox.jsx
│   ├── FichaArtista.jsx
│   ├── Reproduccion.jsx
│   └── TarjetaImagen.jsx
├── datos/
│   └── artistas.js         # Datos de los artistas (único punto para cambiarlos)
├── App.jsx                 # Estado del artista y composición de la app
├── App.css                 # Estilos, ordenados y comentados por componente
└── main.jsx                # Punto de entrada
```

## Tecnologías

- React (`useState`, `useRef`, `useEffect`, props con valores por defecto y componentes)
- Vite
- CSS
- ESLint

## Créditos

- Iconos: [SVG Repo](https://www.svgrepo.com/)
- Textos de los artistas: Wikipedia
- Claude para ayudar a debuggear cosas