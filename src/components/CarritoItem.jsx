export default function CarritoItem({ producto, indice, onEliminar }) {
  return (
    <div className="cart-item">
      <div className="item-emoji">{producto.imagen}</div>
      <div className="item-detalles">
        <h3 className="item-nombre">{producto.nombre}</h3>
        <p className="item-en-stock">En stock</p>
        <button
          type="button"
          className="btn-eliminar"
          onClick={() => onEliminar(indice)}
        >
          Eliminar
        </button>
      </div>
      <div className="item-precio">{producto.precio.toFixed(2)} €</div>
    </div>
  );
}
