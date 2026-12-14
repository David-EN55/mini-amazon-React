import { useState, useEffect } from 'react';

export default function DetalleProducto({
  producto,
  cargando,
  onVolver,
  onAgregarAlCarrito,
}) {
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (producto) {
      document.title = producto.nombre + ' - Mini Amazon';
    }
  }, [producto]);

  useEffect(() => {
    if (!agregado) {
      return;
    }

    const timer = setTimeout(() => {
      setAgregado(false);
    }, 1500);

    return () => {
      clearTimeout(timer);
    };
  }, [agregado]);

  function handleAgregarClick() {
    onAgregarAlCarrito(producto);
    setAgregado(true);
  }

  return (
    <main className="producto-detalle-container">
      <button type="button" className="link-volver" onClick={onVolver}>
        ← Volver a los resultados
      </button>

      {cargando ? (
        <div className="detalle-grid">
          <p>Cargando producto...</p>
        </div>
      ) : !producto ? (
        <div className="detalle-grid">
          <h2>El producto no existe</h2>
        </div>
      ) : (
        <div className="detalle-grid">
          <div className="detalle-imagen">{producto.imagen}</div>
          <div className="detalle-info">
            <h1>{producto.nombre}</h1>
            <p className="detalle-categoria">Categoría: {producto.categoria}</p>
            <hr />
            <p className="detalle-precio">{producto.precio.toFixed(2)} €</p>
            <p className="detalle-descripcion">
              <strong>Acerca de este producto:</strong>
              <br />
              <br />
              {producto.descripcion}
            </p>

            <div className="caja-compra">
              <p className="precio-caja">{producto.precio.toFixed(2)} €</p>
              <p className="envio-gratis">Envío GRATIS</p>
              <p className="en-stock">En stock</p>
              <button
                type="button"
                className={agregado ? 'btn-agregar btn-agregar-confirmado' : 'btn-agregar'}
                onClick={handleAgregarClick}
              >
                {agregado ? (
                  <>
                    <img src="/img/check-icono.png" className="icon-check" alt="Check" />
                    Agregado
                  </>
                ) : (
                  'Agregar al carrito'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
