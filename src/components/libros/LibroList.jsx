import LibroItem from './LibroItem';

function LibroList({ libros, onSelect }) {
  if (!libros || libros.length === 0) {
    return <p className="empty">No hay libros disponibles.</p>;
  }
  return (
    <div className="list-section">
      <h2>Catálogo de Libros</h2>
      {libros.map(libro => (
        <LibroItem key={libro.id} libro={libro} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default LibroList;