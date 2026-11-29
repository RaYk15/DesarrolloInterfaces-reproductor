import fotoDefault from '../assets/alejandro-sanz.png';

// este componente pinta la cabecera (nombre, álbum y progreso) y la ficha del artista (foto e información)
// se le pasa por props nombre, album, foto e informacion.
// si no se le pasa nada el default es alejandro sanz
function FichaArtista({
    nombre = 'Alejandro Sanz',
    foto = fotoDefault,
    album = 'Más',
    informacion = 'Cantautor y compositor español.',
}) {
    return (
        <>
            <header className="cabecera">
                <h1>{nombre}</h1>
                <h2>- {album} -</h2>
                <progress value="30" max="100"></progress>
            </header>

            <section className="presentacion">
                <img src={foto} alt={nombre} />
                <div className="texto">
                    <p>{informacion}</p>
                </div>
            </section>
        </>
    );
}

export default FichaArtista;