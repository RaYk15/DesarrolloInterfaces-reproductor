import { useState } from "react";

function Reproduccion() {
    // useState
    const [reproduciendo, setReproduciendo] = useState(false);
    const [progreso, setProgreso] = useState(0);
    const [volumen, setVolumen] = useState(50);

    // el html que genera el componente
    return (
        <section className="reproductor">
            {/* hay que castear e.target.value a Number, porque viene como texto por default */}
            <input
                type="range" className="progreso-cancion" min="0" max="100"
                value={progreso}
                onChange={(e) => setProgreso(Number(e.target.value))}
            />

            {/* tira para atrás el progreso de reproducción, sin bajar de 0 */}
            <button onClick={() => setProgreso(Math.max(progreso - 10, 0))}>⏪</button>

            {/* cambia entre play y pausa */}
            <button onClick={() => setReproduciendo(!reproduciendo)}>
                {reproduciendo ? '⏸️' : '▶️'}
            </button>

            {/* tira para alante el progreso, sin pasar de 100 */}
            <button onClick={() => setProgreso(Math.min(progreso + 10, 100))}>⏩</button>

            {/* volumen igual que el progreso de la canción, pero si volumen = 0 se cambia el icono */}
            <label className="volumen">
                {volumen === 0 ? '🔇' : '🔊'}
                <input
                    type="range" min="0" max="100"
                    value={volumen}
                    onChange={(e) => setVolumen(Number(e.target.value))}
                />
            </label>
        </section>
    );
}

export default Reproduccion