# Zapas Kitos

Tienda de zapatillas de demostración. Nació en 2022 como proyecto final del curso de JavaScript de Coderhouse y en 2026 la rehíce manteniendo sus tecnologías.

**Sitio:** https://marcopassador.github.io/ZapasKitos/

## Versiones
Las dos versiones están publicadas. El control "Versión 1.0 | 2.0", abajo a la izquierda, lleva a la misma página en la otra.

| | 1.0 (2022) | 2.0 (2026) |
|---|---|---|
| Dirección | [`/v1/`](https://marcopassador.github.io/ZapasKitos/v1/) | [`/`](https://marcopassador.github.io/ZapasKitos/) |
| Páginas | 6 archivos HTML con header y footer copiados | Plantillas y datos en JSON, con Eleventy |
| Catálogo | Dibujado con JavaScript, un archivo por categoría | En el HTML, desde un solo archivo de datos |
| Filtros | No tiene | Marca, precio y orden, guardados en la dirección |
| Zapatilla | Solo la tarjeta | Página propia con talles |
| Vista 3D | No tiene | Kitos One, en tres colores |
| Carrito | Se vacía al cambiar de página | Se conserva, con cantidades por talle |
| Compra | No tiene | Simulada, con confirmación |
| Login | Alcanza con acertar el usuario o la contraseña | Exige los dos datos |
| Portada en escritorio | 2,2 MB | 0,53 MB |

La 1.0 se publica como se entregó, con sus fallas, para que se vea la diferencia. Solo cambia dónde queda la contraseña: la guardaba sin cifrar y sin vencimiento, y ahora se borra al cerrar la pestaña.

## Tecnologías
HTML, CSS, JavaScript, jQuery y Font Awesome. La vista 3D usa [model-viewer](https://modelviewer.dev/). Las páginas se generan con [Eleventy](https://www.11ty.dev/) y se publican con GitHub Actions.

## Cómo se hizo
Cada etapa se definió por escrito en la [especificación](docs/spec-actualizacion.md) y se revisó antes de pasar a la siguiente.

1. **Relevamiento.** Se usó el sitio como cliente, además de leer el código. Así aparecieron el login que aceptaba cualquier contraseña, el carrito que se vaciaba y un error de JavaScript en las tres categorías.
2. **Base y arreglos.** Migración a plantillas y corrección de carrito, registro y login, sin tocar el diseño.
3. **Código.** CSS reescrito con variables y mobile first, y un solo criterio de nombres. Se compararon 78 capturas de antes y después para confirmar que nada cambiara sin querer.
4. **Diseño.** La idea central es la caja de zapatillas: cada producto tiene su tapa y su etiqueta. Se sumaron los filtros y la página por zapatilla.
5. **Carrito y compra.** Panel lateral con cantidades y compra simulada.
6. **Peso, SEO y accesibilidad.** Dos tamaños por foto, uso con teclado, sitemap e imagen para compartir.
7. **Versiones.** La 1.0 publicada junto a la 2.0.
8. **Kitos One.** Una zapatilla de marca propia para sumar la vista 3D. Se partió de un modelo libre, se repintaron sus texturas con la paleta y el logo del sitio y se lo bajó de 7,8 a 1,5 MB. Las fotos del catálogo y de la portada salen del mismo modelo.

### Decisiones
- **jQuery se mantiene:** era parte del proyecto original. Se usa su versión liviana, sin animaciones ni pedidos al servidor.
- **El carrito guarda solo zapatilla, talle, color y cantidad:** el nombre y el precio salen siempre del catálogo, así no quedan desactualizados.
- **Panel del carrito con `<dialog>`:** el navegador ya resuelve el foco y la tecla Escape.
- **Filtros en la dirección:** se pueden compartir y no se pierden al volver atrás.
- **3D solo a pedido:** el visor y el modelo se descargan al tocar "Ver en 3D". Si el equipo no puede mostrarlo, queda la foto.
- **Una sola zapatilla en 3D:** los modelos libres de otras marcas eran escaneos muy distintos entre sí y pesados. Se prefirió una propia bien terminada.
- **Login de demostración:** sin servidor no hay seguridad real, y la pantalla lo aclara. Aun así, la contraseña no se guarda: queda un resumen irreversible (PBKDF2 con sal).

### Controles
- 82 pruebas de filtros, carrito, compra, cuentas y vista 3D en un navegador real, incluidas las de teclado, dos pestañas abiertas, datos guardados inválidos y equipos sin 3D.
- Alineación y desbordes de todas las páginas en 10 anchos, de 320 a 1920 px.
- Accesibilidad con axe, en celular y escritorio.
- Switch de ida y vuelta desde cada página.
- Capturas de la 1.0 publicada comparadas con las de la original.

## Uso
Requiere Node.js 22.

```bash
npm install
npm start       # desarrollo, en http://localhost:8080
npm run build   # genera el sitio en _site/ para GitHub Pages
```

## Estructura
- `src/_data`: zapatillas y categorías
- `src/_includes`: plantillas compartidas
- `src/zapatilla.njk`: plantilla de la página de cada zapatilla
- `src/css`: estilos
- `src/js`: carrito, panel, compra, filtros, cuentas y vista 3D
- `src/modelos`: modelos 3D
- `src/version` y `version.js`: control de versiones
- `v1`: archivos originales de 2022

Para sumar una zapatilla, agregá sus datos en `src/_data/zapatillas.json` y su foto en `src/img/zapatillas`, con el `id` como nombre: `id.webp` de 1000 x 750 e `id-600.webp` de 600 x 450. Para que tenga vista 3D, sumá el modelo en `src/modelos` y su nombre en `modelo`; si trae variantes de color, el `id` de cada color en `colores` tiene que ser el de la variante.

## Créditos
Los precios, los talles y el stock son de ejemplo, y la tienda no vende nada. Las marcas y las fotos de producto pertenecen a sus dueños, salvo Kitos, que es inventada. El modelo 3D de la Kitos One adapta [Materials Variants Shoe](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe), © 2021 Shopify, con licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es): se cambiaron colores, logos y peso. Íconos de [Font Awesome Free](https://fontawesome.com/license/free).
