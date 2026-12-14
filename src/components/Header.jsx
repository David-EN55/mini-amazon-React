export default function Header({
  vista,
  busqueda,
  cantidadCarrito,
  cantidadPedidos,
  onBuscar,
  onIrAInicio,
  onIrACarrito,
  onIrAPedidos,
}) {
  function handleSearchChange(e) {
    onBuscar(e.target.value);
  }

  function handleSearchClick() {
    if (vista !== 'inicio') {
      onIrAInicio();
    }
  }

  return (
    <header className="main-header">
      <div className="nav-left">
        {vista !== 'inicio' && (
          <div className="menu-btn">
            <img src="/img/apartados-icono.png" alt="Menú" className="icon-menu" />
          </div>
        )}
        <button
          type="button"
          className="logo-btn"
          onClick={onIrAInicio}
          aria-label="Ir al inicio"
        >
          <img src="/img/amazon-logo.png" alt="Amazon Logo" className="amazon-logo" />
        </button>
      </div>

      {vista !== 'detalle' && (
        <div className="nav-search">
          <input
            type="text"
            placeholder="Buscar productos..."
            aria-label="Buscar productos"
            value={busqueda}
            onChange={handleSearchChange}
          />
          <button
            type="button"
            className="search-btn"
            onClick={handleSearchClick}
            aria-label="Buscar"
          >
            <img src="/img/lupa_sin_fondo.png" alt="Buscar" className="icon-search" />
          </button>
        </div>
      )}

      <div className={vista === 'detalle' ? 'nav-right nav-right-auto' : 'nav-right'}>
        <button
          type="button"
          className={vista === 'pedidos' ? 'nav-item-btn nav-item-activo' : 'nav-item-btn'}
          onClick={onIrAPedidos}
        >
          <span className="nav-item">
            <img src="/img/recomprar-icono.png" alt="Pedidos" className="icon-orders" />
            <span className="nav-text">
              <small>Devoluciones</small>
              <strong>y Pedidos ({cantidadPedidos})</strong>
            </span>
          </span>
        </button>

        <button
          type="button"
          className={vista === 'carrito' ? 'nav-cart-btn nav-item-activo' : 'nav-cart-btn'}
          onClick={onIrACarrito}
        >
          <span className="nav-cart">
            <span className="cart-icon-wrapper">
              <img src="/img/carrito-icono.png" alt="Carrito" className="icon-cart" />
              <span className="cart-badge">{cantidadCarrito}</span>
            </span>
            <strong>Carrito</strong>
          </span>
        </button>
      </div>
    </header>
  );
}
