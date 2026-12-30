import "./tienda.js";
import { calcularTotal, obtenerCarrito, vaciar } from "./carrito.js";
import { mostrarPrecio } from "./precio.js";
import { nombreCompleto } from "./sesion.js";

const $formulario = $("#formCompra");

const crearRenglon = ({ nombre, marca, precio, foto, talle, cantidad }) =>
  $("<li>", { class: "renglon" }).append(
    $("<img>", { src: foto, alt: "" }),
    $("<div>", { class: "renglon_datos" }).append(
      $("<span>", { class: "renglon_nombre", text: `${marca} ${nombre}` }),
      $("<span>", { text: `Talle ${talle}` }),
      $("<span>", { text: `Cantidad: ${cantidad}` })
    ),
    $("<span>", { class: "renglon_importe", text: mostrarPrecio(precio * cantidad) })
  );

function mostrarResumen() {
  const carrito = obtenerCarrito();

  $(".resumen_lista").empty().append(carrito.map(crearRenglon));
  $(".resumen_total").text(mostrarPrecio(calcularTotal(carrito)));
  $(".compra").prop("hidden", !carrito.length);
  $(".compra_vacia").prop("hidden", carrito.length > 0);
}

function mostrarEntrega() {
  const esEnvio = $formulario.find("[name=entrega]:checked").val() === "envio";
  $(".campo_direccion").prop("hidden", !esEnvio);
  $("#direccion").prop("required", esEnvio);
}

function mostrarPedido({ nombre, direccion }) {
  const numero = `ZK-${Date.now().toString(36).slice(-6).toUpperCase()}`;

  $(".pedido_nombre").text(nombre);
  $(".pedido_numero").text(numero);
  $(".pedido_entrega").text(direccion ? `Envío a ${direccion}` : "Retiro en el local");
  $(".compra_inicio").prop("hidden", true);
  $(".pedido").prop("hidden", false).find("h1").trigger("focus");
}

$formulario.on("change", "[name=entrega]", mostrarEntrega);

$formulario.on("submit", function (e) {
  e.preventDefault();
  if (!obtenerCarrito().length) return;

  const esEnvio = $("#direccion").prop("required");
  const nombre = $("#nombre").val().trim();
  const direccion = esEnvio ? $("#direccion").val().trim() : "";

  if (!nombre || (esEnvio && !direccion)) {
    $(this).find(".formulario_error").text("Completá todos los campos.");
    return;
  }

  // El resumen queda dibujado con lo comprado antes de vaciar el carrito
  mostrarResumen();
  $(document).off("carrito:cambio", mostrarResumen);
  vaciar();
  mostrarPedido({ nombre, direccion });
  this.reset();
});

$(document).on("carrito:cambio", mostrarResumen);
$("#nombre").val(nombreCompleto());
mostrarEntrega();
mostrarResumen();
