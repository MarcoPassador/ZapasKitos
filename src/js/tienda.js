import { agregar, MAXIMO } from "./carrito.js";
import { iniciarFicha } from "./ficha.js";
import { iniciarFiltros } from "./filtros.js";
import { abrirPanel, mostrarPanel } from "./panel.js";
import { salir, usuarioActual } from "./sesion.js";

function mostrarSesion() {
  const usuario = usuarioActual();
  $(".sesion_saludo").text(usuario ? `Hola, ${usuario}` : "");
  $(".sesion").prop("hidden", !usuario);
  $(".sesion_entrar").prop("hidden", Boolean(usuario));
}

$(".ficha_compra").on("submit", function (e) {
  e.preventDefault();
  const talle = Number($(this).find("[name=talle]:checked").val());
  const color = $(this).find("[name=color]:checked").val();
  const $aviso = $(this).find(".ficha_aviso").toggleClass("ficha_aviso-error", !talle);

  if (!talle) {
    $aviso.text("Elegí un talle para agregarla.");
    return;
  }

  if (!agregar({ id: $(this).data("id"), talle, color })) {
    $aviso.addClass("ficha_aviso-error").text(`Podés llevar hasta ${MAXIMO} por talle.`);
    return;
  }

  $aviso.text(`Agregaste el talle ${talle} al carrito.`);
  abrirPanel();
});

$(".ficha_compra").on("change", function () {
  $(this).find(".ficha_aviso").text("");
});

$(".sesion_salir").on("click", () => {
  salir();
  mostrarSesion();
});

// Mantiene al día el carrito y la sesión si cambian en otra pestaña
$(window).on("storage", () => {
  $(document).trigger("carrito:cambio");
  mostrarSesion();
});

mostrarPanel();
mostrarSesion();
iniciarFiltros();
iniciarFicha();
