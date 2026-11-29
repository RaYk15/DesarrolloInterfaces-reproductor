import { useState } from 'react';

// el componente recibe los botones por props {icono, nombre}
// y una función alPulsar para avisar a App de qué botón se ha pulsado
function BarraNav({ botones = [], alPulsar = () => {} }) {
    // el useState de activo empieza en Inicio
    const [activo, setActivo] = useState('Inicio');

    return (
        <nav className="navegacion">
            {botones.map((b) => (
                <button
                    key={b.nombre}
                    aria-label={b.nombre}
                    className={activo === b.nombre ? 'activo' : ''}
                    onClick={() => {
                        setActivo(b.nombre);
                        alPulsar(b.nombre);
                    }}
                >
                    <img src={b.icono} alt="" />
                </button>
            ))}
        </nav>
    );
}

export default BarraNav;