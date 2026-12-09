---
version: 1
slug: "src-app-jsx"
primary_target: "src/App.jsx"
related_targets: ["src/components/Main/Main.jsx"]
---

# Bienestar U — página única (catálogo, ficha, inscripciones)

Scope: la página completa de la app (Header, Main con CatalogoTalleres, FichaInscripcion y GestionInscripciones, Footer). Mode: Operate, con una apertura de producto.
Audiencia y tarea: estudiante que consulta talleres vigentes y se inscribe; profesor que juzga el acabado y prueba el CRUD.
Contenido: solo datos de Firestore (talleres, inscripciones_talleres) y la fecha del día. Restricciones: sin marcas oficiales, aviso de proyecto no oficial, sin texto degradado, vidrio, eyebrows ni plantilla de métrica.

## Direction contract

THESIS: Una tienda de producto aplicada a talleres: cada taller se presenta como Apple presenta un producto, con titulares grandes y silencio alrededor. Rechaza el panel de administración gris con tablas a la vista desde el primer pixel.
OWN-WORLD: Fondo #fbfbfd y bloques #f5f5f7, tinta #1d1d1f, gris #6e6e73, un único acento verde selva #0a6b4c para acciones y estado. Hanken Grotesk variable en todos los niveles, tracking negativo en titulares. Botones en píldora, enlaces "›", esquinas de 22px en mosaicos, sombras suaves con desplazamiento.
STORY: El visitante ve la fecha de hoy y cuántos talleres tienen cupo, recorre el catálogo, abre la ficha de un taller, se inscribe y luego ve, corrige o anula su inscripción en la lista en vivo.
FIRST VIEWPORT: Barra fina con "Bienestar U" y tres anclas; titular centrado a 4.5–5rem "Inscripciones abiertas."; línea con la fecha de hoy y el conteo real de talleres; dos acciones: botón "Inscribirme" (primario) y enlace "Ver talleres ›".
FORM: Estructura y acabado de la web de Apple, fijado por el brief. seed: none (pinned) — "se parezca en estructura y acabado a la web de Apple: Una intefaz dinaminca con animaciones y formal". Interacción firma: la semana del horario dibujada como siete días en cada mosaico, y el titular que entra desenfocado y se asienta.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
