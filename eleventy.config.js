import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js/*.js");
  eleventyConfig.addPassthroughCopy({
    "node_modules/jquery/dist/jquery.min.js": "js/jquery.min.js",
  });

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
