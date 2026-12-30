import fs from "node:fs";
import path from "node:path";
import { HtmlBasePlugin } from "@11ty/eleventy";
import { publicarV1, switchDeVersion } from "./version.js";

const ICONOS = "node_modules/@fortawesome/fontawesome-free/svgs/solid";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js/*.js");
  eleventyConfig.addPassthroughCopy("src/modelos");
  eleventyConfig.addPassthroughCopy({
    "node_modules/jquery/dist/jquery.slim.min.js": "js/jquery.min.js",
    "node_modules/@google/model-viewer/dist/model-viewer.min.js": "js/model-viewer.min.js",
  });

  eleventyConfig.addPassthroughCopy("src/version");
  eleventyConfig.addPassthroughCopy({ "v1/main.css": "v1/main.css", "v1/img": "v1/img" });

  eleventyConfig.addShortcode("switchDeVersion", switchDeVersion);
  eleventyConfig.on("eleventy.after", ({ directories }) =>
    publicarV1("v1", path.join(directories.output, "v1"))
  );

  eleventyConfig.addShortcode("icono", (nombre) =>
    fs
      .readFileSync(path.join(ICONOS, `${nombre}.svg`), "utf8")
      .replace("<svg", '<svg class="icono" aria-hidden="true"')
  );

  const formatoPrecio = new Intl.NumberFormat("es-AR", { useGrouping: "always" });
  eleventyConfig.addFilter("precio", (valor) => `$${formatoPrecio.format(valor)}`);

  eleventyConfig.addFilter("deCategoria", (zapatillas, categoria) =>
    zapatillas.filter((z) => z.categoria === categoria)
  );

  eleventyConfig.addFilter("marcas", (zapatillas) =>
    [...new Set(zapatillas.map((z) => z.marca))].sort()
  );

  eleventyConfig.addFilter("porId", (zapatillas, id) => {
    const zapatilla = zapatillas.find((z) => z.id === id);
    if (!zapatilla) throw new Error(`No existe la zapatilla "${id}" en zapatillas.json`);
    return zapatilla;
  });

  eleventyConfig.addFilter("porSlug", (categorias, slug) => categorias.find((c) => c.slug === slug));

  eleventyConfig.addFilter("relacionadas", (zapatillas, actual, cantidad = 4) =>
    zapatillas
      .filter((z) => z.categoria === actual.categoria && z.id !== actual.id)
      .sort((a, b) => (b.marca === actual.marca) - (a.marca === actual.marca))
      .slice(0, cantidad)
  );

  return {
    dir: { input: "src", output: "_site" },
    htmlTemplateEngine: "njk",
  };
}
