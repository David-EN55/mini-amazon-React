import { useState, useEffect } from 'react';
import ProductoCard from './ProductoCard.jsx';

export default function ListaProductos({
  productos,
  cargando,
  error,
  onVerDetalle,
  onAgregarAlCarrito,
}) {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(() => {
    return localStorage.getItem('categoria_amazon') || 'Todas';
  });

  useEffect(() => {
    localStorage.setItem('categoria_amazon', categoriaSeleccionada);
  }, [categoriaSeleccionada]);

  if (cargando) {
    return (
      <main className="productos-main">
        <p className="estado-mensaje">Cargando productos...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="productos-main">
        <p className="estado-mensaje">{error}</p>
      </main>
    );
  }

  const categorias = ['Todas'];
  productos.forEach((producto) => {
    if (!categorias.includes(producto.categoria)) {
      categorias.push(producto.categoria);
    }
  });

  const productosVisibles =
    categoriaSeleccionada === 'Todas'
      ? productos
      : productos.filter(
          (producto) => producto.categoria === categoriaSeleccionada
        );

  return (
    <main className="productos-main">
      <div className="categorias-barra">
        {categorias.map((categoria) => (
          <button
            key={categoria}
            type="button"
            className={
              categoriaSeleccionada === categoria
                ? 'categoria-btn categoria-btn-activa'
                : 'categoria-btn'
            }
            onClick={() => setCategoriaSeleccionada(categoria)}
          >
            {categoria}
          </button>
        ))}
      </div>

      {productosVisibles.length === 0 ? (
        <p className="estado-mensaje">No se encontraron productos.</p>
      ) : (
        <section className="productos-grid">
          {productosVisibles.map((producto) => (
            <ProductoCard
              key={producto.id}
              producto={producto}
              onVerDetalle={onVerDetalle}
              onAgregarAlCarrito={onAgregarAlCarrito}
            />
          ))}
        </section>
      )}
    </main>
  );
}
