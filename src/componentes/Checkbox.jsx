import { useEffect, useRef, useState } from 'react';

// textos para los estados
const textos = {
    vacio: 'not selected',
    marcado: 'selected',
    indeterminado: 'indeterminate',
};

function Checkbox({ estadoInicial = 'vacio'}) {
    // useRef para poder asignar indeterminate al checkbox
    const ref = useRef(null);

    // el estado vive dentro del componente como useState
    const [estado, setEstado] = useState(estadoInicial);

    // useEffect ejecuta este código después de pintar el componente, cuando ref.current ya contiene el input.
    // [estado] hace que se vuelva a ejecutar cada vez que cambie "estado"
    useEffect(() => {
        if (estado === 'indeterminado') {
            ref.current.indeterminate = true;
        } else {
            ref.current.indeterminate = false;
        }
    }, [estado]);

    return (
        <label>
            <input
                type="checkbox"
                ref={ref}
                checked={estado === 'marcado'}
                onChange={(e) => setEstado(e.target.checked ? 'marcado' : 'vacio')}
            />
            {' '}{textos[estado]}
        </label>
    );
}

export default Checkbox;