// recibe por props el nombre del artista que se está mostrando
function BarraBusqueda({ artista = 'Buscar' }) {
    // html que genera el componente
    return (
        <input
            className="barra-busqueda"
            type="search"
            placeholder={`🔍 ${artista}`}
        />
    );
}

export default BarraBusqueda
