import { useState } from 'react';

// el componente recibe los botones por props {icono, nombre}
function BarraNav({ botones }) {
    // el useState de activo empieza en Inicio
    const [activo, setActivo] = useState('Inicio');

    return (
        <nav className="navegacion">
            {botones.map((b) => (
                <button
                    key={b.nombre}
                    aria-label={b.nombre}
                    className={activo === b.nombre ? 'activo' : ''}
                    onClick={() => setActivo(b.nombre)}
                >
                    <img src={b.icono} alt="" />
                </button>
            ))}
        </nav>
    );
}

export default BarraNav;