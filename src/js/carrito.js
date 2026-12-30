import catalogo from "./catalogo.js";
import { guardar, leer } from "./almacen.js";

const CLAVE = "zapaskitos:carrito";
export const MAXIMO = 10;

const esValido = ({ id, talle, cantidad }) =>
  Number.isInteger(cantidad) &&
  cantidad > 0 &&
  cantidad <= MAXIMO &&
  catalogo.some((z) => z.id === id && z.talles.includes(talle));

function leerRenglones() {
  const guardado = leer(CLAVE, []);
  return Array.isArray(guardado) ? guardado.filter((r) => r && esValido(r)) : [];
}

const esElMismo = (id, talle) => (r) => r.id === id && r.talle === talle;

// Guarda solo id, talle y cantidad: el nombre y el precio salen siempre del catálogo
export const obtenerCarrito = () =>
  leerRenglones().map((r) => ({ ...catalogo.find((z) => z.id === r.id), ...r }));

function guardarRenglones(renglones) {
  guardar(CLAVE, renglones);
  $(document).trigger("carrito:cambio");
}

export function agregar(id, talle) {
  const renglones = leerRenglones();
  const existente = renglones.find(esElMismo(id, talle));
  if (existente?.cantidad === MAXIMO) return false;

  if (existente) existente.cantidad++;
  else renglones.push({ id, talle, cantidad: 1 });
  guardarRenglones(renglones);
  return true;
}

export function cambiarCantidad(id, talle, diferencia) {
  const renglones = leerRenglones();
  const renglon = renglones.find(esElMismo(id, talle));
  if (!renglon) return;

  renglon.cantidad = Math.min(MAXIMO, Math.max(1, renglon.cantidad + diferencia));
  guardarRenglones(renglones);
}

export function quitar(id, talle) {
  const esEse = esElMismo(id, talle);
  guardarRenglones(leerRenglones().filter((r) => !esEse(r)));
}

export const vaciar = () => guardarRenglones([]);

export const contar = (carrito) => carrito.reduce((suma, z) => suma + z.cantidad, 0);

export const calcularTotal = (carrito) =>
  carrito.reduce((suma, z) => suma + z.precio * z.cantidad, 0);
