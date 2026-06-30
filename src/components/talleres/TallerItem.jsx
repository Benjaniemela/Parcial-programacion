import './TallerItem.css';

function TallerItem({ taller, onSelect }) {
  return (
    <div className="taller-item" onClick={() => onSelect(taller.id)}>
      <h3>{taller.nombre}</h3>
      <p className="costo">${taller.costo}</p>
    </div>
  );
}

export default TallerItem;