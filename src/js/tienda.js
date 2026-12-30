import { agregar, calcularTotal, contar, obtenerCarrito, quitar } from "./carrito.js";
import { iniciarFiltros } from "./filtros.js";
import { mostrarPrecio } from "./precio.js";
import { salir, usuarioActual } from "./sesion.js";

function crearRenglon({ id, nombre, marca, precio, foto, ficha, talle, cantidad }) {
  const importe = mostrarPrecio(precio);

  return $("<div>", { class: "carrito_item" }).append(
    $("<img>", { src: foto, alt: "" }),
    $("<div>", { class: "carrito_datos" }).append(
      $("<a>", { href: ficha, class: "carrito_nombre", text: `${marca} ${nombre}` }),
      $("<span>", { text: `Talle ${talle}` }),
      $("<span>", { text: cantidad > 1 ? `${importe} x ${cantidad}` : importe })
    ),
    $("<button>", {
      type: "button",
      class: "carrito_quitar",
      text: "×",
      "aria-label": `Quitar ${marca} ${nombre}, talle ${talle}`,
    }).on("click", () => {
      quitar(id, talle);
      mostrarCarrito();
    })
  );
}

function mostrarCarrito() {
  const carrito = obtenerCarrito();

  $(".carrito_lista").empty().append(carrito.map(crearRenglon));
  $(".carrito_cantidad").text(contar(carrito) || "");
  $(".carrito_total").text(
    carrito.length
      ? `Total: ${mostrarPrecio(calcularTotal(carrito))}`
      : "Todavía no agregaste zapatillas."
  );
}

function mostrarSesion() {
  const usuario = usuarioActual();
  $(".sesion_saludo").text(usuario ? `Hola, ${usuario}` : "");
  $(".sesion").prop("hidden", !usuario);
  $(".sesion_entrar").prop("hidden", Boolean(usuario));
}

$(".ficha_compra").on("submit", function (e) {
  e.preventDefault();
  const talle = Number($(this).find("[name=talle]:checked").val());
  const $aviso = $(this).find(".ficha_aviso").toggleClass("ficha_aviso-error", !talle);

  if (!talle) {
    $aviso.text("Elegí un talle para agregarla.");
    return;
  }

  agregar($(this).data("id"), talle);
  mostrarCarrito();
  $aviso.text(`Agregaste el talle ${talle} al carrito.`);
});

$(".ficha_compra").on("change", function () {
  $(this).find(".ficha_aviso").text("");
});

$(".carrito").prop("hidden", false).hide();
$(".carrito_boton").on("click", function () {
  const abierto = $(this).attr("aria-expanded") === "true";
  $(this).attr("aria-expanded", !abierto);
  $(".carrito").stop(true, true).slideToggle("fast");
});

$(".sesion_salir").on("click", () => {
  salir();
  mostrarSesion();
});

// Mantiene al día el carrito y la sesión si cambian en otra pestaña
$(window).on("storage", () => {
  mostrarCarrito();
  mostrarSesion();
});

mostrarCarrito();
mostrarSesion();
iniciarFiltros();
