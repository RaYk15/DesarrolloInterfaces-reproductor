import { useState } from "react";
import TarjetaImagen from "./TarjetaImagen";

// según lo lejos que esté una tarjeta del centro, le toca una clase u otra
function claseSegunPosicion(diferencia) {
  if (diferencia === 0) return 'centro';

  const lado = diferencia < 0 ? 'izq' : 'dch';

  const distancia = Math.abs(diferencia) === 1 ? 'cerca' : 'lejos';

  return `${distancia} ${lado}`;
}

function Carrusel({ imagenes = [] }) {
  // empieza en la imagen del medio, tenga la lista las que tenga
  const [actual, setActual] = useState(Math.floor(imagenes.length / 2));

  return (
    <ul className="carrusel">
      {imagenes.map((imagen, i) => {
        const diferencia = i - actual;
        if (Math.abs(diferencia) > 3) return null;

        return (
          <TarjetaImagen
            key={imagen.src}
            src={imagen.src}
            alt={imagen.alt}
            clase={claseSegunPosicion(diferencia)}
            onClick={() => setActual(i)}
          />
        );
      })}
    </ul>
  );
}

export default Carrusel;