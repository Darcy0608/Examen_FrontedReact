// archivo useCarritoStore.js
// useCarritoStore.js — ESTADO GLOBAL DEL CARRITO CON ZUSTAND

// Cada producto del carrito tiene esta forma:
//    { id, titulo, precio, imagen, categoria, cantidad }

// create() recibe una función que devuelve el ESTADO y las ACCIONES
// "set" sirve para actualizar el estado (siempre de forma inmutable:
// creamos arreglos/objetos nuevos, nunca modificamos los existentes)
import { create } from 'zustand';

export const useCarritoStore = create((set) => ({
  // ---------------- ESTADO ----------------
  productos: [],

  // ---------------- ACCIONES ----------------

  // AGREGAR: si el producto ya está, sube su cantidad; si no, lo
  // añade con cantidad 1.
  agregarProducto: (producto) =>
    set((state) => {
      const existe = state.productos.find((p) => p.id === producto.id);

      if (existe) {
        return {
          productos: state.productos.map((p) =>
            p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
          ),
        };
      }

      return {
        productos: [...state.productos, { ...producto, cantidad: 1 }],
      };
    }),

  // SUMAR: +1 a la cantidad de un producto que ya está en el carrito
  subirCantidad: (id) =>
    set((state) => ({
      productos: state.productos.map((p) =>
        p.id === id ? { ...p, cantidad: p.cantidad + 1 } : p
      ),
    })),

  // RESTAR: -1 a la cantidad. Si llega a 0, el producto sale del carrito.
  bajarCantidad: (id) =>
    set((state) => ({
      productos: state.productos
        .map((p) => (p.id === id ? { ...p, cantidad: p.cantidad - 1 } : p))
        .filter((p) => p.cantidad > 0),
    })),

  // ELIMINAR: quita el producto completo, sin importar la cantidad
  quitarProducto: (id) =>
    set((state) => ({
      productos: state.productos.filter((p) => p.id !== id),
    })),

  // VACIAR: deja el carrito en cero
  vaciarCarrito: () => set({ productos: [] }),
}));
