import { useState, useEffect } from 'react';
import { useImmer } from 'use-immer';

function cargarNotasIniciales() {
  try {
    const guardado = localStorage.getItem('notas_pedidos_amazon');
    return guardado ? JSON.parse(guardado) : {};
  } catch {
    return {};
  }
}

export default function Pedidos({
  pedidos,
  onSeguirComprando,
  onCambiarEstadoDevolucion,
}) {
  const [filtroEstado, setFiltroEstado] = useState('Todos');
  const [notas, updateNotas] = useImmer(cargarNotasIniciales);

  useEffect(() => {
    document.title = 'Devoluciones y Pedidos - Mini Amazon';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    localStorage.setItem('notas_pedidos_amazon', JSON.stringify(notas));
  }, [notas]);

  function handleNotaChange(pedidoId, texto) {
    updateNotas((draft) => {
      draft[pedidoId] = texto;
    });
  }

  const pedidosFiltrados =
    filtroEstado === 'Todos'
      ? pedidos
      : pedidos.filter((pedido) => pedido.estado === filtroEstado);

  return (
    <main className="pedidos-container">
      <div className="pedidos-cabecera">
        <div>
          <h1>Tus Pedidos y Devoluciones</h1>
          <button
            type="button"
            className="link-seguir"
            onClick={onSeguirComprando}
          >
            ← Volver a la tienda
          </button>
        </div>

        <div className="pedidos-filtros">
          {['Todos', 'En preparación', 'Devolución solicitada'].map(
            (estado) => (
              <button
                key={estado}
                type="button"
                className={
                  filtroEstado === estado
                    ? 'categoria-btn categoria-btn-activa'
                    : 'categoria-btn'
                }
                onClick={() => setFiltroEstado(estado)}
              >
                {estado}
              </button>
            )
          )}
        </div>
      </div>

      <hr className="divisor-principal" />

      {pedidosFiltrados.length === 0 ? (
        <div className="carrito-vacio">
          {pedidos.length === 0
            ? 'Todavía no has realizado ningún pedido. Añade productos al carrito y tramita tu compra.'
            : 'No hay pedidos con el estado seleccionado.'}
        </div>
      ) : (
        <div className="pedidos-lista">
          {pedidosFiltrados.map((pedido) => (
            <article key={pedido.id} className="pedido-card">
              <div className="pedido-card-header">
                <div>
                  <span className="pedido-etiqueta">PEDIDO REALIZADO</span>
                  <strong>{pedido.fecha}</strong>
                </div>
                <div>
                  <span className="pedido-etiqueta">TOTAL</span>
                  <strong className="precio-final">
                    {pedido.total.toFixed(2)} €
                  </strong>
                </div>
                <div>
                  <span className="pedido-etiqueta">ESTADO</span>
                  <span
                    className={
                      pedido.estado === 'Devolución solicitada'
                        ? 'pedido-estado estado-devolucion'
                        : 'pedido-estado estado-preparacion'
                    }
                  >
                    {pedido.estado}
                  </span>
                </div>
                <div>
                  <span className="pedido-etiqueta">N.º PEDIDO</span>
                  <strong>#{pedido.id}</strong>
                </div>
              </div>

              <div className="pedido-card-body">
                <div className="pedido-items">
                  {pedido.items.map((item, indice) => (
                    <div
                      key={item.cartItemId ?? indice}
                      className="pedido-item-fila"
                    >
                      <span className="pedido-item-emoji">{item.imagen}</span>
                      <span className="pedido-item-nombre">{item.nombre}</span>
                      <span className="pedido-item-precio">
                        {item.precio.toFixed(2)} €
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pedido-acciones">
                  <label
                    htmlFor={`nota-${pedido.id}`}
                    className="pedido-nota-label"
                  >
                    Nota de entrega o motivo de devolución:
                  </label>
                  <input
                    id={`nota-${pedido.id}`}
                    type="text"
                    className="pedido-nota-input"
                    placeholder="Ej: Dejar en conserjería..."
                    value={notas[pedido.id] || ''}
                    onChange={(e) =>
                      handleNotaChange(pedido.id, e.target.value)
                    }
                  />
                  <button
                    type="button"
                    className="btn-devolucion"
                    onClick={() => onCambiarEstadoDevolucion(pedido.id)}
                  >
                    {pedido.estado === 'Devolución solicitada'
                      ? 'Cancelar devolución'
                      : 'Solicitar devolución'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
