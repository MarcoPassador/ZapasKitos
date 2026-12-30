import {
  calcularTotal,
  cambiarCantidad,
  contar,
  MAXIMO,
  obtenerCarrito,
  quitar,
} from "./carrito.js";
import { mostrarPrecio } from "./precio.js";

const $panel = $(".carrito");
const $lista = $panel.find(".carrito_lista");

const crearBoton = (clase, texto, etiqueta, inactivo = false) =>
  $("<button>", { type: "button", class: clase, text: texto, "aria-label": etiqueta }).prop(
    "disabled",
    inactivo
  );

function crearRenglon({ id, nombre, marca, precio, foto, ficha, talle, cantidad }) {
  const producto = `${marca} ${nombre}, talle ${talle}`;

  return $("<li>", { class: "renglon" })
    .data({ id, talle })
    .append(
      $("<img>", { src: foto, alt: "" }),
      $("<div>", { class: "renglon_datos" }).append(
        $("<a>", { href: ficha, class: "renglon_nombre", text: `${marca} ${nombre}` }),
        $("<span>", { text: `Talle ${talle}` })
      ),
      $("<span>", { class: "renglon_importe", text: mostrarPrecio(precio * cantidad) }),
      $("<div>", { class: "renglon_acciones" }).append(
        $("<div>", { class: "cantidad" }).append(
          crearBoton("cantidad_menos", "−", `Restar una ${producto}`, cantidad === 1),
          $("<span>", { text: cantidad }),
          crearBoton("cantidad_mas", "+", `Sumar una ${producto}`, cantidad === MAXIMO)
        ),
        crearBoton("renglon_quitar", "Quitar", `Quitar ${producto}`)
      )
    );
}

export function mostrarPanel() {
  const carrito = obtenerCarrito();
  const vacio = !carrito.length;

  $lista.empty().append(carrito.map(crearRenglon)).prop("hidden", vacio);
  $panel.find(".carrito_vacio").prop("hidden", !vacio);
  $panel.find(".carrito_pie").prop("hidden", vacio);
  $panel.find(".carrito_total").text(mostrarPrecio(calcularTotal(carrito)));
  $(".carrito_cantidad").text(contar(carrito) || "");
}

export function abrirPanel() {
  if (!$panel[0].open) $panel[0].showModal();
}

const cerrarPanel = () => $panel[0].close();

// La lista se vuelve a dibujar en cada cambio, así que hay que devolver el foco al mismo control
function enfocar(indice, selector) {
  const $renglones = $lista.children();
  const $renglon = $renglones.eq(Math.min(indice, $renglones.length - 1));
  const $control = $renglon.find(selector);

  if ($control.is(":enabled")) $control.trigger("focus");
  else if ($renglon.length) $renglon.find("button:enabled").first().trigger("focus");
  else $panel.find(".carrito_cerrar").trigger("focus");
}

function alTocar(selector, accion) {
  $lista.on("click", selector, function () {
    const $renglon = $(this).closest(".renglon");
    const { id, talle } = $renglon.data();
    const indice = $renglon.index();

    accion(id, talle);
    enfocar(indice, selector);
  });
}

alTocar(".cantidad_menos", (id, talle) => cambiarCantidad(id, talle, -1));
alTocar(".cantidad_mas", (id, talle) => cambiarCantidad(id, talle, 1));
alTocar(".renglon_quitar", quitar);

$(".carrito_boton").on("click", abrirPanel);
$panel.on("click", ".carrito_cerrar, .carrito_vacio a", cerrarPanel);
$panel.on("click", (e) => {
  if (e.target === $panel[0]) cerrarPanel();
});
$(document).on("carrito:cambio", mostrarPanel);
