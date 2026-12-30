import catalogo from "./catalogo.js";
import { guardar, leer } from "./almacen.js";

const CLAVE = "zapaskitos:carrito";

const esValido = ({ id, talle, cantidad }) =>
  Number.isInteger(cantidad) &&
  cantidad > 0 &&
  catalogo.some((z) => z.id === id && z.talles.includes(talle));

function leerRenglones() {
  const guardado = leer(CLAVE, []);
  return Array.isArray(guardado) ? guardado.filter((r) => r && esValido(r)) : [];
}

const esElMismo = (id, talle) => (r) => r.id === id && r.talle === talle;

// Guarda solo id, talle y cantidad: el nombre y el precio salen siempre del catálogo
export const obtenerCarrito = () =>
  leerRenglones().map((r) => ({ ...catalogo.find((z) => z.id === r.id), ...r }));

export function agregar(id, talle) {
  const renglones = leerRenglones();
  const existente = renglones.find(esElMismo(id, talle));

  if (existente) existente.cantidad++;
  else renglones.push({ id, talle, cantidad: 1 });
  guardar(CLAVE, renglones);
}

export function quitar(id, talle) {
  const esEse = esElMismo(id, talle);
  guardar(CLAVE, leerRenglones().filter((r) => !esEse(r)));
}

export const contar = (carrito) => carrito.reduce((suma, z) => suma + z.cantidad, 0);

export const calcularTotal = (carrito) =>
  carrito.reduce((suma, z) => suma + z.precio * z.cantidad, 0);
