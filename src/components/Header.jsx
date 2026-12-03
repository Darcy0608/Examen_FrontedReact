// Header.jsx — ENCABEZADO (Es un componente estático)
// Muestra el logo, nombre de la tienda y un contador del carrito.

//  - useEffect es un efecto secundario que cambia el título
//    de la pestaña del navegador cada vez que cambia el carrito.

import { useEffect } from 'react';

import { useCarritoStore } from '../store/useCarritoStore.js';

function Header() {
  

  // Selector de Zustand: calculamos el TOTAL de unidades del carrito.
  // Devuelve un número, así el Header solo se vuelve a pintar
  // cuando ese número cambia.
  const totalUnidades = useCarritoStore((state) =>
    state.productos.reduce((acumulado, p) => acumulado + p.cantidad, 0)
  );

  // useEffect: se ejecuta después de pintar y cada vez que
  // "totalUnidades" cambie (está en el arreglo de dependencias).
  useEffect(() => {
    document.title =
      totalUnidades > 0 ? `(${totalUnidades}) FrutiValle` : 'FrutiValle'; 
  }, [totalUnidades]);

  
}

export default Header;
