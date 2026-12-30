import fs from "node:fs/promises";
import path from "node:path";

export function switchDeVersion(actual, otraUrl) {
  const opcion = (version, anio) =>
    version === actual
      ? `<span aria-current="true" title="Diseño de ${anio}">${version}</span>`
      : `<a href="${otraUrl}" title="Ver el diseño de ${anio}">${version}</a>`;

  return `<nav class="version" aria-label="Versión del sitio">Versión ${opcion("1.0", 2022)}${opcion("2.0", 2026)}</nav>`;
}

// La 1.0 guarda la contraseña sin cifrar: publicada, la conserva solo mientras la pestaña está abierta
async function publicarScripts(origen, destino, archivos) {
  for (const archivo of archivos) {
    const codigo = await fs.readFile(path.join(origen, archivo), "utf8");
    await fs.writeFile(
      path.join(destino, archivo),
      codigo.replaceAll("localStorage", "sessionStorage")
    );
  }
}

export async function publicarV1(origen, destino) {
  const archivos = await fs.readdir(origen, { recursive: true });
  await fs.mkdir(destino, { recursive: true });
  await publicarScripts(origen, destino, archivos.filter((a) => a.endsWith(".js")));

  for (const archivo of archivos.filter((a) => a.endsWith(".html"))) {
    const pagina = archivo.replaceAll("\\", "/");
    const raizV1 = "../".repeat(pagina.split("/").length - 1);
    const raizV2 = `${raizV1}../`;
    const enV2 = raizV2 + (pagina === "index.html" ? "" : pagina);

    const html = (await fs.readFile(path.join(origen, archivo), "utf8"))
      .replace(/(href|src)="\//g, `$1="${raizV1}`)
      .replace(/<(input|select|textarea)([^>]*?) name="[^"]*"/g, "<$1$2")
      .replace(
        "</head>",
        `    <meta name="robots" content="noindex">
    <link rel="stylesheet" href="${raizV2}version/version.css">
    <script src="${raizV2}version/transicion.js"></script>
</head>`
      )
      .replace("</body>", `    <div class="version-espacio"></div>
    ${switchDeVersion("1.0", enV2)}
</body>`);

    const salida = path.join(destino, archivo);
    await fs.mkdir(path.dirname(salida), { recursive: true });
    await fs.writeFile(salida, html);
  }
}
