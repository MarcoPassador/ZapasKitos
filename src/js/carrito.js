import catalogo from "./catalogo.js";
import { guardar, leer } from "./almacen.js";

const CLAVE = "zapaskitos:carrito";

// Guarda solo id y cantidad: el nombre y el precio salen siempre del catálogo
export function obtenerCarrito() {
  const guardado = leer(CLAVE, {});

  return catalogo
    .filter(({ id }) => Number.isInteger(guardado[id]) && guardado[id] > 0)
    .map((zapatilla) => ({ ...zapatilla, cantidad: guardado[zapatilla.id] }));
}

export function agregar(id) {
  const guardado = leer(CLAVE, {});
  guardar(CLAVE, { ...guardado, [id]: (guardado[id] || 0) + 1 });
}

export function quitar(id) {
  const { [id]: _, ...resto } = leer(CLAVE, {});
  guardar(CLAVE, resto);
}

export const contar = (carrito) => carrito.reduce((suma, z) => suma + z.cantidad, 0);

export const calcularTotal = (carrito) =>
  carrito.reduce((suma, z) => suma + z.precio * z.cantidad, 0);
