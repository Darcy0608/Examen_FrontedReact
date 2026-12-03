// Inicio.jsx — PÁGINA DE BIENVENIDA
// Página estática con imágenes de las dos secciones.
// Usa useNavigate en los botones para ir a cada sección.

import { useNavigate } from 'react-router-dom';

import bannerCatalogo from '../assets/banner-catalogo.jpg';
import bannerCompras from '../assets/banner-compras.jpg';

function Inicio() {
  const navigate = useNavigate();

  return (
    <div className="inicio">
      <h2 className="inicio__titulo">Bienvenido a FrutiValle</h2>
      <p className="inicio__texto">
        Explora productos reales traídos desde APIs libres, agrégalos a tu
        carrito y revisa el valor total de tu compra.
      </p>

      <div className="inicio__tarjetas">
        {/* Tarjeta de la Section 1 */}
        <article className="tarjeta-inicio">
          <img src={bannerCatalogo} alt="Vista previa del catálogo" />
          <h3>Catálogo</h3>
          <p>Productos con fetch (FakeStoreAPI) y con Axios (DummyJSON).</p>
          <button
            type="button"
            className="btn btn--primario"
            onClick={() => navigate('/catalogo')}
          >
            Ver catálogo
          </button>
        </article>

        {/* Tarjeta de la Section 2 */}
        <article className="tarjeta-inicio">
          <img src={bannerCompras} alt="Vista previa del carrito" />
          <h3>Mis compras</h3>
          <p>Carrito global con Zustand: agregar productos, subir o bajar cantidades y quitarlos</p>
          <button
            type="button"
            className="btn btn--secundario"
            onClick={() => navigate('/compras')}
          >
            Ir al carrito
          </button>
        </article>
      </div>
    </div>
  );
}

export default Inicio;
