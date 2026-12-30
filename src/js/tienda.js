import { agregar, calcularTotal, contar, obtenerCarrito, quitar } from "./carrito.js";
import { salir, usuarioActual } from "./sesion.js";

function crearRenglon({ id, nombre, precio, imagen, cantidad }) {
  const detalle = cantidad > 1 ? `$${precio} x ${cantidad}` : `$${precio}`;

  return $("<div>", { class: "car_produ" }).append(
    $("<img>", { src: imagen, alt: "" }),
    $("<div>", { class: "produ_text" }).append(
      $("<h3>", { text: nombre }),
      $("<span>", { class: "precioCar", text: detalle })
    ),
    $("<button>", { type: "button", class: "borrar", text: "X", "aria-label": `Quitar ${nombre}` })
      .data("id", id)
  );
}

function mostrarCarrito() {
  const carrito = obtenerCarrito();

  $("#car_products").empty().append(carrito.map(crearRenglon));
  $(".car_num").text(contar(carrito) || "");
  $("#precioTot").text(
    carrito.length ? `Precio Total: $${calcularTotal(carrito)}` : "Todavía no agregaste zapatillas"
  );
}

function mostrarSesion() {
  const usuario = usuarioActual();
  $("#logued").text(usuario ? `Bienvenido ${usuario}` : "");
  $("#divLogued").prop("hidden", !usuario);
}

$(".linkZap").on("click", function () {
  agregar($(this).data("id"));
  mostrarCarrito();
});

$("#car_products").on("click", ".borrar", function () {
  quitar($(this).data("id"));
  mostrarCarrito();
});

$("#carrito_div").prop("hidden", false).hide();
$("#carrito").on("click", function () {
  const abierto = $(this).attr("aria-expanded") === "true";
  $(this).attr("aria-expanded", !abierto);
  $("#carrito_div").stop(true, true).slideToggle("slow");
});

$("#salir").on("click", () => {
  salir();
  mostrarSesion();
});

$("#foot_scroll_a").on("click", (e) => {
  e.preventDefault();
  const $titulo = $("#titu");
  $("html").animate({ scrollTop: 0 }, () => $titulo.fadeOut("slow").fadeIn("slow"));
});

// Mantiene al día el carrito y la sesión si cambian en otra pestaña
$(window).on("storage", () => {
  mostrarCarrito();
  mostrarSesion();
});

mostrarCarrito();
mostrarSesion();
