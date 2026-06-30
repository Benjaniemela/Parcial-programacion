import './LibroDetail.css';

function LibroDetail({ libro }) {
  if (!libro) {
    return (
      <div className="detail-empty">
        Selecciona un libro para ver su detalle
      </div>
    );
  }
  return (
    <div className="libro-detail">
      <h2>{libro.titulo}</h2>
      <div className="detail-grid">
        <div><strong>ID:</strong> {libro.id}</div>
        <div><strong>Autor:</strong> {libro.autor}</div>
        <div><strong>ISBN:</strong> {libro.isbn}</div>
        <div><strong>Páginas:</strong> {libro.paginas}</div>
        <div><strong>Editorial:</strong> {libro.editorial}</div>
      </div>
      {libro.sinopsis && (
        <div className="sinopsis">
          <strong>Sinopsis:</strong>
          <p>{libro.sinopsis}</p>
        </div>
      )}
    </div>
  );
}

export default LibroDetail;