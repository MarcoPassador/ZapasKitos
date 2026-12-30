const $filtros = $(".filtros");
const $lista = $filtros.nextAll(".catalogo");
const $cajas = $lista.children();

function leerDireccion() {
  const parametros = new URLSearchParams(location.search);
  const marcas = parametros.getAll("marca");

  $filtros.find("[name=marca]").each(function () {
    this.checked = marcas.includes(this.value);
  });
  $filtros.find("select").each(function () {
    this.value = parametros.get(this.name) ?? "";
    if (this.selectedIndex < 0) this.value = "";
  });
}

function guardarDireccion() {
  const parametros = new URLSearchParams(
    $filtros.serializeArray().filter(({ value }) => value).map(({ name, value }) => [name, value])
  );
  const consulta = parametros.size ? `?${parametros}` : "";
  history.replaceState(null, "", location.pathname + consulta + location.hash);
}

function aplicar() {
  const marcas = $filtros.find("[name=marca]:checked").get().map((campo) => campo.value);
  const [minimo, maximo] = $filtros.find("[name=precio]").val().split("-").map(Number);
  const orden = $filtros.find("[name=orden]").val();

  const visibles = $cajas.get().filter(({ dataset }) => {
    const precio = Number(dataset.precio);
    return (
      (!marcas.length || marcas.includes(dataset.marca)) &&
      precio >= (minimo || 0) &&
      precio <= (maximo || Infinity)
    );
  });

  if (orden) {
    const sentido = orden === "menor" ? 1 : -1;
    visibles.sort((a, b) => sentido * (a.dataset.precio - b.dataset.precio));
  }

  $cajas.detach();
  $lista.append(visibles).prop("hidden", !visibles.length);
  $(".catalogo_vacio").prop("hidden", visibles.length > 0);
  $(".catalogo_cantidad").text(
    visibles.length === 1 ? "1 zapatilla" : `${visibles.length} zapatillas`
  );
}

export function iniciarFiltros() {
  if (!$filtros.length) return;

  leerDireccion();
  aplicar();
  $filtros.prop("hidden", false);

  $filtros.on("submit", (e) => e.preventDefault());
  $filtros.on("change", () => {
    aplicar();
    guardarDireccion();
  });
  $(".filtros_limpiar").on("click", () => {
    $filtros.find("[name=marca]").prop("checked", false).first().trigger("focus");
    $filtros.find("select").val("");
    aplicar();
    guardarDireccion();
  });
}
