import TallerItem from './TallerItem';

function TallerList({ talleres, onSelect }) {
  if (!talleres || talleres.length === 0) {
    return <p className="empty">No hay talleres disponibles.</p>;
  }
  return (
    <div className="list-section">
      <h2>Talleres y Cursos</h2>
      {talleres.map(taller => (
        <TallerItem key={taller.id} taller={taller} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default TallerList;