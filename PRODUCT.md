# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Estudiantes de la Universidad de la Amazonia que quieren inscribirse en una actividad extracurricular de Bienestar Universitario. Entran desde el celular o un computador del campus, revisan qué talleres tienen cupo abierto, en qué horario y con qué instructor, y diligencian la ficha de inscripción. Un segundo público, el profesor que evalúa el proyecto, juzga primero si parece un producto real y después prueba el CRUD.

## Product Purpose
Bienestar U publica los talleres vigentes (colección `talleres`, cargada por Bienestar) y recoge las inscripciones de los estudiantes (colección `inscripciones_talleres`, escrita desde la app). Éxito: el estudiante encuentra su taller, se inscribe en menos de un minuto y puede corregir o anular su ficha; la vista de inscripciones refleja los cambios en tiempo real.

## Positioning
No es una plataforma institucional: es un proyecto académico no oficial que simula la oficina de Bienestar con datos reales de Firestore, sin cifras inventadas.

## Operating Context
- Proyecto académico de Programación Web (React + Vite, MUI, Firebase Firestore).
- Sin autenticación: cualquiera puede listar, crear, editar y eliminar inscripciones.
- Interfaz en español.

## Capabilities and Constraints
- Talleres: `titulo`, `instructor`, `Horario` (con H mayúscula, tal como está en Firestore). Solo lectura desde la app, salvo cargar datos de ejemplo cuando la colección está vacía.
- Inscripciones: `tallerTitulo`, `instructor`, `participante`, `programaAcademico`, `telefono` (más `creadoEn` como marca de tiempo para ordenar).
- Listar, buscar, filtrar (instructor y jornada/día deducidos de `Horario`), ordenar (título, instructor, fecha de registro), ver ficha de detalle y CRUD en tiempo real.
- Estados de carga, vacío y error; escritorio y móvil.
- Componentes por carpeta (`Nombre.jsx` + `Nombre.css`); `db` se importa como `import db from '../../Firebase/config'`.

## Brand Commitments
- Nombres visibles: "Bienestar U" y "Universidad de la Amazonia", solo como texto. Sin logos, escudos ni marcas oficiales.
- Aviso permanente de proyecto académico no oficial.
- Referencia de acabado dada por el usuario: la estructura y el acabado de la web de Apple, formal y con animaciones, sin copiar su marca.
- Evitar el aspecto de plantilla o IA: nada de texto con degradado, tarjetas de vidrio, etiquetas pequeñas sobre cada título ni la plantilla de número grande con etiqueta.

## Evidence on Hand
No hay fotografías, testimonios ni cifras reales. Todo dato visible sale de Firestore; los datos de ejemplo se marcan como tales.

## Product Principles
1. El dato manda: lo que se ve en pantalla viene de Firestore, nunca se inventa.
2. Inscribirse es el camino principal; todo lo demás lo apoya.
3. Lo honesto antes que lo vistoso: se dice que es un proyecto académico no oficial.
4. Igual de usable en el celular que en el escritorio.
