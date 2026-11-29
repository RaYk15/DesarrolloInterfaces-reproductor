import { useState } from 'react';
import iconoSkipB from '../assets/skip-back-svgrepo-com.svg';
import iconoSkipF from '../assets/skip-forward-svgrepo-com.svg';
import iconoPause from '../assets/pause-svgrepo-com.svg';
import iconoPlay from '../assets/play-svgrepo-com.svg';
import iconoSound from '../assets/sound-svgrepo-com.svg';
import iconoSoundOff from '../assets/sound-off-svgrepo-com.svg';

function Reproduccion() {
    // useStates: si está sonando, por dónde va la canción y el volumen
    const [reproduciendo, setReproduciendo] = useState(false);
    const [progreso, setProgreso] = useState(0);
    const [volumen, setVolumen] = useState(50);

    return (
        <section className="reproductor">
            {/* e.target.value viene como texto, por eso se pasa a Number */}
            <input
                type="range" className="progreso-cancion" min="0" max="100"
                value={progreso}
                onChange={(e) => setProgreso(Number(e.target.value))}
            />

            {/* retrocede 10 el progreso sin bajar de 0 */}
            <button onClick={() => setProgreso(Math.max(progreso - 10, 0))}>
                <img src={iconoSkipB} alt="Retroceder" />
            </button>

            {/* cambia entre play y pausa */}
            <button onClick={() => setReproduciendo(!reproduciendo)}>
                <img
                    src={reproduciendo ? iconoPause : iconoPlay}
                    alt={reproduciendo ? 'Pausa' : 'Reproducir'}
                />
            </button>

            {/* avanza 10 el progreso sin pasar de 100 */}
            <button onClick={() => setProgreso(Math.min(progreso + 10, 100))}>
                <img src={iconoSkipF} alt="Avanzar" />
            </button>

            {/* si el volumen está a 0 cambia al icono de silencio */}
            <label className="volumen">
                <img
                    src={volumen === 0 ? iconoSoundOff : iconoSound}
                    alt={volumen === 0 ? 'Silenciado' : 'Volumen'}
                />
                <input
                    type="range" min="0" max="100"
                    value={volumen}
                    onChange={(e) => setVolumen(Number(e.target.value))}
                />
            </label>
        </section>
    );
}

export default Reproduccion;