function Resultados({ numitems, datos }) {
  return (
    <div id="resultados">
      <h2>El tiempo los proximos dias sera:</h2>
      <p>{datos.location.name}</p>
      <p>{datos.location.country}</p>
      <p>{datos.location.tz_id}</p>

      {datos.forecast.forecastday.slice(0, numitems).map((dia) => (
        <div key={dia.date_epoch}>
          <p>{new Date(dia.date_epoch * 1000).toLocaleDateString("es-Es")}</p>

          <img
            className="tiempoimg"
            src={dia.day.condition.icon}
            alt={dia.day.condition.text}
          />
          <p>Humedad: {dia.day.avghumidity}%</p>
        </div>
      ))}
    </div>
  );
}

export default Resultados;
