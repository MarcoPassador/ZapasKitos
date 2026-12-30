import catalogo from "./catalogo.js";
import { guardar, leer } from "./almacen.js";

const CLAVE = "zapaskitos:carrito";
export const MAXIMO = 10;

const buscarColor = ({ colores }, color) => colores?.find((c) => c.id === color);

const esValido = ({ id, talle, color, cantidad }) =>
  Number.isInteger(cantidad) &&
  cantidad > 0 &&
  cantidad <= MAXIMO &&
  catalogo.some(
    (z) =>
      z.id === id &&
      z.talles.includes(talle) &&
      (z.colores ? Boolean(buscarColor(z, color)) : color === undefined)
  );

function leerRenglones() {
  const guardado = leer(CLAVE, []);
  return Array.isArray(guardado) ? guardado.filter((r) => r && esValido(r)) : [];
}

const esElMismo = (a) => (b) => a.id === b.id && a.talle === b.talle && a.color === b.color;

// Guarda solo id, talle, color y cantidad: el nombre y el precio salen siempre del catálogo
export const obtenerCarrito = () =>
  leerRenglones().map((r) => {
    const zapatilla = catalogo.find((z) => z.id === r.id);
    const color = buscarColor(zapatilla, r.color);
    return {
      ...zapatilla,
      ...r,
      foto: color?.foto ?? zapatilla.foto,
      detalle: `Talle ${r.talle}${color ? `, ${color.nombre}` : ""}`,
    };
  });

function guardarRenglones(renglones) {
  guardar(CLAVE, renglones);
  $(document).trigger("carrito:cambio");
}

export function agregar(elegida) {
  const renglones = leerRenglones();
  const existente = renglones.find(esElMismo(elegida));
  if (existente?.cantidad === MAXIMO) return false;

  if (existente) existente.cantidad++;
  else renglones.push({ ...elegida, cantidad: 1 });
  guardarRenglones(renglones);
  return true;
}

export function cambiarCantidad(elegida, diferencia) {
  const renglones = leerRenglones();
  const renglon = renglones.find(esElMismo(elegida));
  if (!renglon) return;

  renglon.cantidad = Math.min(MAXIMO, Math.max(1, renglon.cantidad + diferencia));
  guardarRenglones(renglones);
}

export function quitar(elegida) {
  const esEse = esElMismo(elegida);
  guardarRenglones(leerRenglones().filter((r) => !esEse(r)));
}

export const vaciar = () => guardarRenglones([]);

export const contar = (carrito) => carrito.reduce((suma, z) => suma + z.cantidad, 0);

export const calcularTotal = (carrito) =>
  carrito.reduce((suma, z) => suma + z.precio * z.cantidad, 0);
