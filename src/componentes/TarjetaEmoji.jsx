function TarjetaEmoji({ emoji, clase, onClick }) {
  return (
    <li className={clase} onClick={onClick}>
      {emoji}
    </li>
  );
}

export default TarjetaEmoji;