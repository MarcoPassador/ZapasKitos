import { ingresar, registrar } from "./sesion.js";

const valor = (id) => $(`#${id}`).val().trim();

function alEnviar(formulario, accion) {
  $(formulario).on("submit", async function (e) {
    e.preventDefault();
    const $error = $(this).find(".formulario_error").text("");
    const $boton = $(this).find(".formulario_boton").prop("disabled", true);

    const mensaje = await accion();
    if (!mensaje) {
      location.href = "index.html";
      return;
    }

    $error.text(mensaje);
    $boton.prop("disabled", false);
  });
}

alEnviar("#formLogin", async () => {
  const correcto = await ingresar(valor("usuario"), $("#contra").val());
  return correcto ? "" : "Nombre o contraseña incorrectos";
});

alEnviar("#formRegistro", async () => {
  const datos = {
    nombre: valor("nombre"),
    apellido: valor("apellido"),
    usuario: valor("usuario"),
    contra: $("#contra").val(),
  };

  if (!datos.nombre || !datos.apellido || !datos.usuario) return "Completá todos los campos";
  if (datos.contra !== $("#confirmacion").val()) return "Las contraseñas no coinciden";
  return (await registrar(datos)) ? "" : "Ese nombre de usuario ya existe";
});
