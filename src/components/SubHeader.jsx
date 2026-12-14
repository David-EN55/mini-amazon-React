export default function SubHeader({ totalCarrito, onVaciarCarrito }) {
  return (
    <div className="sub-header">
      <div className="menu-btn">
        <img src="/img/apartados-icono.png" alt="Menú" className="icon-menu" />
      </div>
      <div className="checkout-info">
        <span>
          Subtotal: <strong className="price-text">{totalCarrito.toFixed(2)} €</strong>
        </span>
        <button type="button" className="btn-vaciar" onClick={onVaciarCarrito}>
          Vaciar Carrito
        </button>
      </div>
    </div>
  );
}
