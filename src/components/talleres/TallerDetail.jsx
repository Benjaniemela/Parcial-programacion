import './TallerDetail.css';

function TallerDetail({ taller }) {
  if (!taller) {
    return (
      <div className="detail-empty">
        Selecciona un taller para ver su detalle
      </div>
    );
  }
  return (
    <div className="taller-detail">
      <h2>{taller.nombre}</h2>
      <div className="detail-grid">
        <div><strong>ID:</strong> {taller.id}</div>
        <div><strong>Profesor:</strong> {taller.profesor}</div>
        <div><strong>Duración:</strong> {taller.duracionMeses} mes(es)</div>
        <div><strong>Costo:</strong> ${taller.costo}</div>
        <div className="full-width"><strong>Horario:</strong> {taller.diaHorario}</div>
      </div>
      {taller.requisitos && (
        <div className="requisitos">
          <strong>Requisitos:</strong>
          <p>{taller.requisitos}</p>
        </div>
      )}
    </div>
  );
}

export default TallerDetail;