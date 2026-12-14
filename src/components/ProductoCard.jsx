import { useState, useEffect } from 'react';

export default function ProductoCard({
  producto,
  onVerDetalle,
  onAgregarAlCarrito,
}) {
  const [agregado, setAgregado] = useState(false);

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

  function handleAgregarClick(e) {
    e.stopPropagation();
    onAgregarAlCarrito(producto);
    setAgregado(true);
  }

  return (
    <div className="producto-card" onClick={() => onVerDetalle(producto.id)}>
      <div className="producto-emoji">{producto.imagen}</div>
      <h3 className="producto-nombre">{producto.nombre}</h3>
      <p className="producto-precio">{producto.precio.toFixed(2)} €</p>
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
  );
}
