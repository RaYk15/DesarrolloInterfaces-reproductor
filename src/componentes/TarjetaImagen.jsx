function TarjetaImagen({ src, alt = '', clase = '', onClick }) {
  return (
    <li className={clase} onClick={onClick}>
      <img src={src} alt={alt} />
    </li>
  );
}

export default TarjetaImagen;