import { useState } from "react";

function BarraBusqueda() {
    // html que genera el componente
    return (
        <input
            className="barra-busqueda"
            type="search"
            placeholder="🔍 Alejandro Sanz"
        />
    );
}

export default BarraBusqueda