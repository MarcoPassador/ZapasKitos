# Spec: actualización de Zapas Kitos

## Objetivo
Mejorar la calidad de código y el diseño manteniendo las tecnologías: HTML, CSS, JavaScript y jQuery. Se suma Eleventy solo como herramienta de desarrollo.

## Etapa 1: base y arreglos
- El sitio se genera desde plantillas; las zapatillas y categorías viven en `src/_data`. Las direcciones actuales se mantienen.
- Catálogo: cada foto corresponde a su nombre y marca. Se ve aunque JavaScript no cargue.
- Carrito: se conserva al cambiar de página y al volver; agrupa por cantidad; el total y el contador siempre coinciden con lo que muestra.
- Registro: guarda la cuenta solo si las contraseñas coinciden y el usuario no existe. Al terminar, deja la sesión iniciada y va a Inicio.
- Login: exige usuario y contraseña correctos. Si fallan, lo dice sin aclarar cuál. Si entra, va a Inicio.
- Sesión: se puede cerrar desde cualquier página de la tienda.
- La contraseña nunca se guarda legible ni viaja en la dirección. Las pantallas aclaran que es una demo.

El diseño general no cambia en esta etapa.

## Etapa 2: código
CSS con variables y pensado primero para celular; limpieza de estilos y archivos sin uso.

- Un solo criterio de nombres: `bloque_parte`. JavaScript usa las mismas clases que el CSS.
- El diseño no cambia: cada pantalla se compara con la versión anterior en seis anchos.

## Etapa 3: diseño
Identidad propia, portada sin publicidad ajena, filtros por marca y precio, y página por zapatilla con talles.

- **Identidad:** la caja de zapatillas. Cada producto es una caja con tapa y etiqueta. Azul noche, tomado del azul original, rojo tomate para tapas y botones, Bebas Neue en títulos y Barlow en textos.
- **Portada:** una zapatilla del catálogo, el lema original y accesos a las tres categorías.
- **Fotos:** todas con el mismo encuadre y proporción.
- **Tarjeta:** toda la caja lleva a la página de la zapatilla. No depende de pasar el mouse.
- **Filtros:** varias marcas a la vez, rango de precio y orden. Quedan en la dirección, así se pueden compartir y no se pierden al volver. Si no hay resultados, lo dice y ofrece limpiar los filtros. Sin JavaScript se ve el catálogo completo.
- **Página de zapatilla:** foto, datos, talles y otras de la misma categoría. Los talles agotados se ven pero no se eligen. Sin talle elegido no se agrega y se avisa.
- **Carrito:** cada talle es un renglón distinto.
- Precios y stock son de ejemplo.

## Etapa 4: carrito y compra
Panel lateral con cantidades y compra simulada, sin pedir datos de pago.

- **Panel:** se abre desde el header y al agregar una zapatilla. Se cierra con la X, con Escape o tocando afuera, y el foco vuelve a donde estaba.
- **Cantidades:** de 1 a 10 por talle. Para sacar un renglón está "Quitar". El total se actualiza en el momento.
- **Carrito vacío:** lo dice y ofrece ver las zapatillas.
- **Compra:** pide nombre y forma de entrega; la dirección, solo si es envío. Si hay una cuenta iniciada, el nombre ya viene cargado.
- **Confirmación:** muestra número de pedido y resumen, y vacía el carrito.
- No se piden datos de pago. Lo que se completa no se guarda ni se envía, y la pantalla lo aclara.

## Etapa 5: peso, SEO y accesibilidad
Fotos parejas en WebP, uso con teclado y datos para compartir.

- Cada foto se publica en dos tamaños y el navegador elige. Las que están más abajo se cargan al llegar.
- Font Awesome y jQuery salen del propio sitio; de jQuery, solo la parte que se usa.
- Todas las páginas tienen descripción, dirección canónica e imagen para compartir. Login, registro, compra y la 1.0 quedan fuera de los buscadores.
- "Saltar al contenido" es lo primero que se alcanza con el teclado.
- Página 404 propia.

## Etapa 6: versiones, README y publicación
Switch entre la 1.0 y la 2.0, y documentación del proceso.

- El switch está en todas las páginas y lleva a la misma en la otra versión. Una zapatilla lleva a su categoría en la 1.0; la compra, a Inicio.
- La 1.0 se publica en `/v1/` tal como se entregó en 2022, con sus fallas. Único cambio: la contraseña, que el original guarda sin cifrar, dura solo mientras la pestaña está abierta.

## Etapa 7: Kitos One en 3D
Una zapatilla de marca propia, con tres colores y vista 3D.

- **Vista 3D:** la ficha muestra la foto y el botón "Ver en 3D". El visor y el modelo se descargan recién al tocarlo. Se puede girar, acercar y volver a la foto.
- **Colores:** cambian la foto y el modelo a la vez. El color elegido llega al carrito y a la compra; cada color y talle es un renglón distinto.
- **Realidad aumentada:** en celulares compatibles aparece "Ver en tu piso".
- **Si falla:** sin 3D en el equipo o sin conexión, lo dice y queda la foto. Sin JavaScript no aparece el botón.
- **Teclado:** el modelo se gira con las flechas.
- **Portada:** la Kitos One es la zapatilla destacada. El botón principal lleva a su ficha con la vista 3D ya abierta.
- Cualquier zapatilla puede tener vista 3D si se le suma un modelo en los datos.
- El modelo base es de Shopify, con licencia CC BY 4.0, y se acredita en la ficha y en el README.
