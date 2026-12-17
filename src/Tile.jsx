function Tile({ src }) {
  return (
    <div id="tileosm">
      <h2>Mapa de la zona</h2>
      <img src={src} alt="Mapa obtenido de OpenStreetMap" />
      <p>© OpenStreetMap contributors</p>
    </div>
  );
}

export default Tile;
