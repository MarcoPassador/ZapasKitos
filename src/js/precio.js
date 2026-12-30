const formato = new Intl.NumberFormat("es-AR", { useGrouping: "always" });

export const mostrarPrecio = (valor) => `$${formato.format(valor)}`;
