import { agregar, calcularTotal, contar, obtenerCarrito, quitar } from "./carrito.js";
import { salir, usuarioActual } from "./sesion.js";

function crearRenglon({ id, nombre, precio, imagen, cantidad }) {
  const detalle = cantidad > 1 ? `$${precio} x ${cantidad}` : `$${precio}`;

  return $("<div>", { class: "carrito_item" }).append(
    $("<img>", { src: imagen, alt: "" }),
    $("<div>", { class: "carrito_datos" }).append(
      $("<h3>", { text: nombre }),
      $("<span>", { text: detalle })
    ),
    $("<button>", { type: "button", class: "carrito_quitar", text: "X", "aria-label": `Quitar ${nombre}` })
      .data("id", id)
  );
}

function mostrarCarrito() {
  const carrito = obtenerCarrito();

  $(".carrito_lista").empty().append(carrito.map(crearRenglon));
  $(".carrito_cantidad").text(contar(carrito) || "");
  $(".carrito_total").text(
    carrito.length ? `Precio Total: $${calcularTotal(carrito)}` : "Todavía no agregaste zapatillas"
  );
}

function mostrarSesion() {
  const usuario = usuarioActual();
  $(".sesion_saludo").text(usuario ? `Bienvenido ${usuario}` : "");
  $(".sesion").prop("hidden", !usuario);
}

$(".zapatilla").on("click", function () {
  agregar($(this).data("id"));
  mostrarCarrito();
});

$(".carrito_lista").on("click", ".carrito_quitar", function () {
  quitar($(this).data("id"));
  mostrarCarrito();
});

$(".carrito").prop("hidden", false).hide();
$(".carrito_boton").on("click", function () {
  const abierto = $(this).attr("aria-expanded") === "true";
  $(this).attr("aria-expanded", !abierto);
  $(".carrito").stop(true, true).slideToggle("slow");
});

$(".sesion_salir").on("click", () => {
  salir();
  mostrarSesion();
});

$(".footer_subir").on("click", (e) => {
  e.preventDefault();
  const $titulo = $(".header_titulo");
  $("html").animate({ scrollTop: 0 }, () => $titulo.fadeOut("slow").fadeIn("slow"));
});

// Mantiene al día el carrito y la sesión si cambian en otra pestaña
$(window).on("storage", () => {
  mostrarCarrito();
  mostrarSesion();
});

mostrarCarrito();
mostrarSesion();
