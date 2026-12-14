import { useState, useEffect } from 'react';
import CarritoItem from './CarritoItem.jsx';

export default function Carrito({
  carrito,
  totalCarrito,
  onSeguirComprando,
  onEliminarProducto,
  onVaciarCarrito,
  onTramitarPedido,
  onVerPedidos,
}) {
  const [pedidoTramitado, setPedidoTramitado] = useState(false);

  useEffect(() => {
    document.title = `Carrito (${carrito.length}) - Mini Amazon`;
  }, [carrito.length]);

  useEffect(() => {
    if (!pedidoTramitado) {
      return;
    }

    const timer = setTimeout(() => {
      setPedidoTramitado(false);
    }, 5000);

    return () => {
      clearTimeout(timer);
    };
  }, [pedidoTramitado]);

  function handleTramitarPedido() {
    if (carrito.length === 0) {
      return;
    }
    onTramitarPedido();
    setPedidoTramitado(true);
  }

  return (
    <main className="carrito-container">
      <div className="carrito-lista">
        <h1>Cesta de la compra</h1>
        <button type="button" className="link-seguir" onClick={onSeguirComprando}>
          Seguir comprando
        </button>
        <hr className="divisor-principal" />

        {pedidoTramitado && (
          <div className="pedido-confirmado">
            <span>¡Pedido tramitado con éxito! Gracias por tu compra. </span>
            <button type="button" className="link-seguir" onClick={onVerPedidos}>
              Ver en Mis Pedidos
            </button>
          </div>
        )}

        {carrito.length === 0 ? (
          <div className="carrito-vacio">Tu cesta de Amazon está vacía.</div>
        ) : (
          <div>
            {carrito.map((producto, indice) => (
              <CarritoItem
                key={producto.cartItemId ?? indice}
                producto={producto}
                indice={indice}
                onEliminar={onEliminarProducto}
              />
            ))}
          </div>
        )}
      </div>

      <div className="carrito-resumen">
        <div className="resumen-box">
          <div className="checkout-info">
            <img src="/img/check-icono.png" alt="Check" className="icon-check-small" />
            <span className="envio-gratis-text">
              Tu pedido es elegible para envío GRATIS.
            </span>
          </div>

          <h2 className="subtotal-texto">
            Subtotal ({carrito.length} productos):{' '}
            <strong className="precio-final">{totalCarrito.toFixed(2)} €</strong>
          </h2>

          <button
            type="button"
            className="btn-tramitar"
            onClick={handleTramitarPedido}
          >
            Tramitar pedido
          </button>
          <button
            type="button"
            className="btn-vaciar-cesta"
            onClick={onVaciarCarrito}
          >
            Vaciar Cesta
          </button>
        </div>
      </div>
    </main>
  );
}
