const $ficha = $(".ficha");
const $foto = $ficha.find(".ficha_foto");
const $vista = $ficha.find(".ficha_vista");
const $boton = $ficha.find(".ficha_3d-boton");
const $aviso = $ficha.find(".ficha_3d-aviso");
const { modelo, nombre } = $ficha.find(".ficha_3d").data() ?? {};

let visor;
let cargando = false;
let intentos = 0;

// Textos que model-viewer anuncia a los lectores de pantalla
const LADOS = { front: "el frente", back: "atrás", left: "la izquierda", right: "la derecha" };
const TEXTOS = {
  "interaction-prompt": "Usá el mouse, el dedo o las flechas para girarla",
  ...Object.fromEntries(
    Object.entries(LADOS).flatMap(([lado, texto]) => [
      [lado, `Vista desde ${texto}`],
      [`upper-${lado}`, `Vista desde arriba, hacia ${texto}`],
      [`lower-${lado}`, `Vista desde abajo, hacia ${texto}`],
    ])
  ),
};

const AYUDA = matchMedia("(hover: none)").matches
  ? "Girala con un dedo y acercala con dos."
  : "Arrastrá para girarla y usá la rueda para acercarla.";

const colorElegido = () => $ficha.find("[name=color]:checked");

function mostrarColor() {
  const $color = colorElegido();
  if (!$color.length) return;

  const { foto, texto } = $color.data();
  const src = `${foto}-600.webp`;
  if ($foto.attr("src") !== src) {
    $foto.attr({
      srcset: `${src} 600w, ${foto}.webp 1000w`,
      src,
      alt: `Zapatilla ${nombre}, ${texto.toLowerCase()}`,
    });
  }
  if (visor) {
    visor.variantName = $color.val();
    visor.alt = `${nombre} en 3D, color ${texto.toLowerCase()}`;
  }
}

const puedeMostrar3D = () => Boolean(document.createElement("canvas").getContext("webgl2"));

async function crearVisor() {
  if (!puedeMostrar3D()) throw new Error("Sin WebGL");
  await import("./model-viewer.min.js");

  // model-viewer recuerda las descargas fallidas: cada reintento necesita otra dirección
  const src = intentos ? `${modelo}?intento=${intentos}` : modelo;
  intentos++;

  const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $visor = $("<model-viewer>", { class: "ficha_visor" }).attr({
    src,
    loading: "eager",
    "camera-controls": "",
    "touch-action": "pan-y",
    "camera-orbit": "38deg 74deg 80%",
    "camera-target": "auto 0.055m auto",
    "min-camera-orbit": "auto auto 40%",
    "max-camera-orbit": "auto 100deg 110%",
    "shadow-intensity": "0.7",
    "shadow-softness": "0.9",
    "interaction-prompt": sinMovimiento ? "none" : "auto",
    a11y: JSON.stringify(TEXTOS),
    ar: "",
    "ar-scale": "fixed",
  });
  $visor.append(
    $("<button>", {
      type: "button",
      slot: "ar-button",
      class: "boton boton-linea ficha_ar",
      text: "Ver en tu piso",
    })
  );

  try {
    await new Promise((listo, fallo) => {
      $visor.one("load", listo).one("error", fallo);
      $foto.after($visor);
    });
  } catch (error) {
    $visor.remove();
    throw error;
  }
  return $visor[0];
}

function mostrar3D(activo) {
  $vista.toggleClass("ficha_vista-3d", activo);
  $boton.find("span").text(activo ? "Ver foto" : "Ver en 3D");
  $aviso.text(activo ? AYUDA : "");
}

async function alternar() {
  if (cargando) return;
  if (visor) {
    mostrar3D(!$vista.hasClass("ficha_vista-3d"));
    return;
  }

  cargando = true;
  $aviso.text("Cargando la vista 3D…");
  try {
    visor = await crearVisor();
    mostrarColor();
    mostrar3D(true);
  } catch {
    $aviso.text("No pudimos abrir la vista 3D. Probá de nuevo o desde otro equipo.");
  } finally {
    cargando = false;
  }
}

export function iniciarFicha() {
  $ficha.on("change", "[name=color]", mostrarColor);
  mostrarColor();
  $boton.prop("hidden", false).on("click", alternar);
  if (modelo && location.hash === "#3d") alternar();
}
