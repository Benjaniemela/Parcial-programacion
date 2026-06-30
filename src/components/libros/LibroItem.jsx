import './LibroItem.css';

function LibroItem({ libro, onSelect }) {
  return (
    <div className="libro-item" onClick={() => onSelect(libro.id)}>
      <h3>{libro.titulo}</h3>
      <p className="autor">por {libro.autor}</p>
    </div>
  );
}

export default LibroItem;