import { useState, useEffect } from 'react';
import { useImmer } from 'use-immer';
import Header from './components/Header.jsx';
import SubHeader from './components/SubHeader.jsx';
import ListaProductos from './components/ListaProductos.jsx';
import DetalleProducto from './components/DetalleProducto.jsx';
import Carrito from './components/Carrito.jsx';
import Pedidos from './components/Pedidos.jsx';

function cargarCarritoInicial() {
  try {
    const guardado = localStorage.getItem('carrito_amazon');
    return guardado ? JSON.parse(guardado) : [];
  } catch {
    return [];
  }
}

function cargarPedidosIniciales() {
  try {
    const guardado = localStorage.getItem('pedidos_amazon');
    return guardado ? JSON.parse(guardado) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [vista, setVista] = useState('inicio');
  const [productoSeleccionadoId, setProductoSeleccionadoId] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [carrito, updateCarrito] = useImmer(cargarCarritoInicial);
  const [pedidos, updatePedidos] = useImmer(cargarPedidosIniciales);

  useEffect(() => {
    let cancelado = false;

    async function cargarProductos() {
      try {
        const response = await fetch('/data.json');
        if (!response.ok) {
          throw new Error('Error HTTP: ' + response.status);
        }
        const data = await response.json();
        if (!cancelado) {
          setProductos(data);
          setCargando(false);
        }
      } catch {
        if (!cancelado) {
          setError('Error al cargar los productos.');
          setCargando(false);
        }
      }
    }

    cargarProductos();

    return () => {
      cancelado = true;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('carrito_amazon', JSON.stringify(carrito));
  }, [carrito]);

  useEffect(() => {
    localStorage.setItem('pedidos_amazon', JSON.stringify(pedidos));
  }, [pedidos]);

  useEffect(() => {
    if (vista === 'detalle') {
      document.title = 'Detalle del Producto - Mini Amazon';
    } else if (vista === 'carrito') {
      document.title = 'Carrito de Compras - Mini Amazon';
    } else if (vista === 'pedidos') {
      document.title = 'Devoluciones y Pedidos - Mini Amazon';
    } else {
      document.title = 'Mini Amazon - Inicio';
    }
  }, [vista]);

  function handleAgregarAlCarrito(producto) {
    updateCarrito((draft) => {
      draft.push({
        ...producto,
        cartItemId: Date.now() + Math.random(),
      });
    });
  }

  function handleEliminarDelCarrito(indice) {
    updateCarrito((draft) => {
      draft.splice(indice, 1);
    });
  }

  function handleVaciarCarrito() {
    updateCarrito((draft) => {
      draft.length = 0;
    });
  }

  function handleTramitarPedido() {
    if (carrito.length === 0) {
      return;
    }

    const total = carrito.reduce((suma, item) => suma + item.precio, 0);
    const nuevoPedido = {
      id: Date.now(),
      fecha: new Date().toLocaleDateString('es-ES'),
      total: total,
      estado: 'En preparación',
      items: carrito.map((item) => ({ ...item })),
    };

    updatePedidos((draft) => {
      draft.unshift(nuevoPedido);
    });

    updateCarrito((draft) => {
      draft.length = 0;
    });
  }

  function handleCambiarEstadoDevolucion(pedidoId) {
    updatePedidos((draft) => {
      const pedido = draft.find((item) => item.id === pedidoId);
      if (pedido) {
        pedido.estado =
          pedido.estado === 'Devolución solicitada'
            ? 'En preparación'
            : 'Devolución solicitada';
      }
    });
  }

  function handleVerDetalle(idProducto) {
    setProductoSeleccionadoId(idProducto);
    setVista('detalle');
  }

  function handleIrAInicio() {
    setVista('inicio');
  }

  function handleIrACarrito() {
    setVista('carrito');
  }

  function handleIrAPedidos() {
    setVista('pedidos');
  }

  function handleBuscar(texto) {
    setBusqueda(texto);
    if (vista !== 'inicio') {
      setVista('inicio');
    }
  }

  const totalCarrito = carrito.reduce((total, item) => total + item.precio, 0);

  const productosFiltrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  const productoActual = productos.find(
    (producto) => producto.id === productoSeleccionadoId
  );

  return (
    <>
      <Header
        vista={vista}
        busqueda={busqueda}
        cantidadCarrito={carrito.length}
        cantidadPedidos={pedidos.length}
        onBuscar={handleBuscar}
        onIrAInicio={handleIrAInicio}
        onIrACarrito={handleIrACarrito}
        onIrAPedidos={handleIrAPedidos}
      />

      {vista === 'inicio' && (
        <>
          <SubHeader
            totalCarrito={totalCarrito}
            onVaciarCarrito={handleVaciarCarrito}
          />
          <ListaProductos
            productos={productosFiltrados}
            cargando={cargando}
            error={error}
            onVerDetalle={handleVerDetalle}
            onAgregarAlCarrito={handleAgregarAlCarrito}
          />
        </>
      )}

      {vista === 'detalle' && (
        <DetalleProducto
          producto={productoActual}
          cargando={cargando}
          onVolver={handleIrAInicio}
          onAgregarAlCarrito={handleAgregarAlCarrito}
        />
      )}

      {vista === 'carrito' && (
        <Carrito
          carrito={carrito}
          totalCarrito={totalCarrito}
          onSeguirComprando={handleIrAInicio}
          onEliminarProducto={handleEliminarDelCarrito}
          onVaciarCarrito={handleVaciarCarrito}
          onTramitarPedido={handleTramitarPedido}
          onVerPedidos={handleIrAPedidos}
        />
      )}

      {vista === 'pedidos' && (
        <Pedidos
          pedidos={pedidos}
          onSeguirComprando={handleIrAInicio}
          onCambiarEstadoDevolucion={handleCambiarEstadoDevolucion}
        />
      )}
    </>
  );
}
