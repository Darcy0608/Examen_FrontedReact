import { useState, useEffect } from 'react';
import axios from 'axios';

import { apiDummy } from '../services/apiDummy.js';
import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

// Debe ser la MISMA lista de ProductosFetch (aquí la usamos al revés)
const FRUTAS_Y_VERDURAS = [
  'Apple', 'Kiwi', 'Lemon', 'Mulberry', 'Strawberry',
  'Cucumber', 'Green Bell Pepper', 'Green Chili Pepper',
  'Potatoes', 'Red Onions',
];

function ProductosAxios() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [orden, setOrden] = useState('nombre'); 

  const agregarProducto = useCarritoStore((state) => state.agregarProducto);

  useEffect(() => {
    const controlador = new AbortController();

    const cargarProductos = async () => {
      try {
        setCargando(true);

        // Axios: "params" arma la URL ?limit=50 por nosotros
        const respuesta = await apiDummy.get('/products/category/groceries', {
          params: { limit: 50 },
          signal: controlador.signal,
        });

        // Axios ya convierte a JSON: los datos están en respuesta.data
        const normalizados = respuesta.data.products
          .filter((p) => !FRUTAS_Y_VERDURAS.includes(p.title)) // lo que NO es fruta
          .map((p) => ({
            id: `ab-${p.id}`, // prefijo "ab" = abarrotes
            titulo: p.title,
            precio: p.price,
            imagen: p.thumbnail,
            categoria: 'Abarrotes',
            stock: p.stock,
          }));

        setProductos(normalizados);
        setError(null);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError('No se pudieron cargar los productos. ' + err.message);
        }
      } finally {
        if (!controlador.signal.aborted) setCargando(false);
      }
    };

    cargarProductos();
    return () => controlador.abort();
  }, []);

  const ordenados = [...productos].sort((a, b) => {
    if (orden === 'menor') return a.precio - b.precio;
    if (orden === 'mayor') return b.precio - a.precio;
    return a.titulo.localeCompare(b.titulo);
  });

  return (
    <div>
      <div className="catalogo__barra">
        <h2 className="catalogo__titulo">
          Abarrotes <span className="etiqueta etiqueta--axios">Axios</span>
        </h2>
        <select
          className="buscador"
          value={orden}
          onChange={(e) => setOrden(e.target.value)}
          aria-label="Ordenar productos"
        >
          <option value="nombre">Nombre (A-Z)</option>
          <option value="menor">Precio: menor a mayor</option>
          <option value="mayor">Precio: mayor a menor</option>
        </select>
      </div>

      {cargando ? (
        <div className="estado estado--cargando">
          <span className="spinner"></span> Cargando abarrotes...
        </div>
      ) : error ? (
        <div className="estado estado--error">⚠️ {error}</div>
      ) : (
        <div className="grilla">
          {ordenados.map((producto) => (
            <article key={producto.id} className="tarjeta">
              <div className="tarjeta__imagen">
                <img src={producto.imagen} alt={producto.titulo} loading="lazy" />
              </div>
              <span className="tarjeta__categoria">{producto.categoria}</span>
              <h3 className="tarjeta__titulo">{producto.titulo}</h3>
              <p className="tarjeta__precio">{formatearPrecio(producto.precio)}</p>
              <p className="tarjeta__stock">Disponibles: {producto.stock}</p>

              <button
                type="button"
                className="btn btn--primario"
                onClick={() => agregarProducto(producto)}
                disabled={producto.stock === 0}
              >
                Agregar al carrito
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductosAxios;