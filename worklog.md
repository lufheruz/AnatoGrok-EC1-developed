# AnatoGrok - Worklog

Proyecto: Plataforma interactiva de simulacro de anatomía (EC1 Miembro Superior)
Estilo: Neón futurista cyberpunk (cian/turquesa sobre fondo oscuro con grid)

---
Task ID: 0
Agent: main
Task: Inicialización y planificación de AnatoGrok

Work Log:
- Explorado el proyecto Next.js 16 existente (shadcn/ui, Tailwind 4, framer-motion disponibles)
- Verificado dev server corriendo en puerto 3000
- Definida arquitectura: data layer + validation + storage + sounds + componentes neón + 3 modos
- Creada lista de 13 tareas

Stage Summary:
- Stack confirmado: Next.js 16, TS, Tailwind 4, shadcn/ui, framer-motion, zustand
- Plan de archivos definido en src/lib y src/components/anato

---
Task ID: 1-13
Agent: main
Task: Implementación completa de AnatoGrok (plataforma de simulacro EC1 miembro superior)

Work Log:
- Creada capa de datos (src/lib/anatomy-data.ts): 60 preguntas reales (30 Hombro, 15 Brazo, 15 Antebrazo) con parser de nomenclatura Drive (TEMA_P{num}_{letra}_{tipo}_a_{respuesta}.png) y selector de examen (4/3/3)
- Creado sistema de validación (src/lib/validation.ts): 3 niveles (CORRECTA/PARCIAL/INCORRECTA), case-insensitive, sin acentos, sinónimos + Levenshtein para variaciones ortográficas
- Creados helpers de localStorage (storage.ts) y sonidos sutiles Web Audio (sounds.ts)
- Estilizado tema neón cyberpunk en globals.css: grid animado, glow cian/turquesa, paneles, botones, inputs, scrollbar, animaciones (pulse/flicker/scanline/sweep)
- Creado componente AnatomyImage (SVG anatómico con esqueletos por región + puntos etiquetados a/b/c con resaltado neón)
- Creado ImageViewer con zoom (rueda + botones +/−) y pan (arrastrar pointer events, doble clic reset)
- Creados timers: StartCountdown (5s círculo neón cian decreciente) y QuestionTimer (40s con 3 etapas verde/amarillo/rojo + auto-avance)
- Creado HomeScreen con 3 tarjetas de modo + stats + toggle de sonido
- Creado ExamMode: countdown → 10 preguntas secuenciales → revisión final con puntaje y detalle
- Creado PracticeMode: selección de tema + preguntas sin timer + retroalimentación inmediata (FeedbackCard)
- Creado StudyZone con 5 pestañas: Repositorio (60 ítems con reveal + filtros + búsqueda), Tablas de músculos, esquema SVG del plexo braquial, diagrama SVG de arterias, mnemotécnicas
- Conectado page.tsx con estado de vistas + footer sticky (min-h-screen flex flex-col)
- Corregidos: error de hidratación button-in-button (tarjetas a div role=button), bug de lista vacía en práctica con tema preseleccionado, lint setState-in-effect refactorizando finalizeExam

Verificación con Agent Browser:
- Home renderiza sin errores de hidratación
- Examen: countdown 5s → 10 preguntas con timer/zoom/pregunta/campo → revisión final con 20% y detalle
- Práctica: respuesta correcta sin acentos validada como CORRECTA (100%), respuesta incorrecta como INCORRECTA con recomendación
- Zona de estudio: repositorio revela respuesta+sinónimos, plexo/arterias/tablas/mnemotécnicas renderizan
- Zoom funciona (botones → 180%)
- Footer sticky correcto en móvil (390x844) y desktop
- Lint limpio, dev server estable (GET / 200)

Stage Summary:
- Plataforma AnatoGrok completa y funcional en / 
- 3 modos operativos, 60 preguntas, validación inteligente de 3 niveles, diseño neón cyberpunk
- Persistencia en localStorage, sonidos sutiles opcionales, lazy rendering de imágenes SVG
- Auto-verificación con Agent Browser exitosa en todos los flujos principales

---
Task ID: R1-R7 (Revisión: integración real del Drive)
Agent: main
Task: Extraer imágenes reales del Google Drive y corregir preguntas/respuestas según nomenclatura

Work Log:
- Listado el folder del Drive vía embeddedfolderview → 60 archivos con IDs y nombres extraídos
- Escrito parser Python robusto (scripts/parse_drive.py) que maneja:
  · Multi-punto (a, b, a1, a2, b1, b2) con colores (Rojo/Azul/Celeste/Verde/Morado/Fucsia/Rosado/Blanco)
  · Tipos multi-palabra (Donde se inserta, Qué se origina, Nombre tipo y género, etc.)
  · Preposiciones "a" dentro de respuestas (no confundirlas con letra de punto)
  · Puntos no definidos en fase de respuestas (tipo implícito heredado)
- Parseadas 60 placas → 99 preguntas (51 Hombro, 28 Brazo, 20 Antebrazo)
- Descargadas las 60 imágenes del Drive (247MB) y optimizadas a WebP 1000px q78 (2.6MB, -99%)
- Generado src/lib/anatomy-data.ts automáticamente desde el JSON parseado
  · Preguntas = tipo literal del nombre ("Inserción:", "Nombre:", "Identifica:", "¿Dónde desemboca?:")
  · Respuestas = última parte del nombre del archivo
- Añadida generación automática de sinónimos en validation.ts (quita prefijos Nervio/Músculo/Arteria/Vena + equivalencias cubital↔ulnar, circunflejo↔axilar)
- Creado componente DriveImage con lazy loading nativo, placeholder neón, fade-in y badge de punto
- Reescritos ExamMode, PracticeMode y StudyZone para usar imágenes reales + nueva estructura multi-punto
- Actualizado HomeScreen con conteos reales (51/28/20) y StudyZone muestra todas las placas con sus puntos

Verificación con Agent Browser:
- Home: muestra 51/28/20 preguntas por tema
- Examen: countdown → pregunta con imagen real P29 (Inserción distal, punto a2 azul) → respuesta "tuberculo menor del humero" validada CORRECTA → revisión final 11% con detalle y respuestas del Drive
- Práctica: imagen P14 Antebrazo (Inserción, Braquiorradial) → "braquiorradial" validado CORRECTA (sinónimo sin prefijo Músculo) → retroalimentación inmediata
- Zona de estudio: 60 placas con imágenes reales, P01 muestra punto a (Azul)→Nervio mediano y punto b (Celeste)→Músculo pronador redondo
- 60 imágenes cargadas con lazy loading (13 visibles inicialmente)
- Sin errores de consola ni hidratación, lint limpio

Stage Summary:
- Imágenes reales del Drive integradas y optimizadas (2.6MB total WebP)
- Preguntas = tipo literal del nombre del archivo; respuestas = última parte del nombre
- 99 preguntas reales (51 Hombro / 28 Brazo / 20 Antebrazo) distribuidas en los 3 modos
- Validación inteligente con sinónimos automáticos (acepta "braquiorradial" para "Músculo Braquiorradial")
- Auto-verificación con Agent Browser exitosa en los 3 modos

---
Task ID: R8-R13 (Revisión 2: placas multi-punto juntas + validación estricta + plexo)
Agent: main
Task: Corregir bug de imagen en punto b, agrupar puntos por placa, validación estricta y origen radicular

Work Log:
- Añadido selectExamPlates() en anatomy-data.ts: selecciona 10 PLACAS (4 Hombro, 3 Brazo, 3 Antebrazo) en vez de preguntas individuales
- Reescrito ExamMode: cada paso = 1 placa con TODOS sus puntos (a, b, a1, a2) y un textarea por punto; la imagen carga UNA vez por placa (corrige el bug de que no cargaba en punto b); timer 40s por placa; revisión final muestra cada placa con todos sus puntos y feedback individual
- Reescrito PracticeMode: cada paso = 1 placa; "Comprobar respuestas" valida TODOS los puntos a la vez; retroalimentación inmediata por punto; "Siguiente placa" avanza
- Validación más estricta en validation.ts:
  · CORRECTA solo con: coincidencia exacta normalizada, variación ortográfica menor (mismo # de palabras), o usuario contiene candidato completo (>= 8 chars)
  · Eliminado el "contains → 95% correct" laxo para candidatos cortos
  · PARCIAL solo si similitud ≥ 0.8 o palabra clave larga compartida + similitud ≥ 0.55
  · INCORRECTA en caso contrario
- Añadido origen radicular de ramas terminales en esquema del plexo braquial (StudyZone):
  · Musculocutáneo → C5-C6 (C7)
  · Mediano → C5-T1 (C6-C8)
  · Ulnar (cubital) → C8-T1 (C7)
  · Axilar → C5-C6
  · Radial → C5-T1 (C6-C8)
  · Tabla nueva "ORIGEN RADICULAR DE LAS RAMAS TERMINALES" con columna de cordón e inervación
- Actualizado HomeScreen para mostrar "30/15/15 placas" (no preguntas individuales)

Verificación con Agent Browser:
- Examen: placa P29 (3 puntos: a1, a2, b) muestra 3 textareas juntos con imagen cargando (1000px) → bug resuelto
- Examen: "vena axilar" → CORRECTA exacta; "musculo trapecio" → CORRECTA exacta; respuestas vacías → INCORRECTA; score 19% (3 aciertos de ~16 puntos)
- Práctica: P27 "arteria subclavia" → CORRECTA; "musculocutaneo" → PARCIAL ("muy cercana pero con errores menores")
- Práctica: P25 "pectoral menor" → CORRECTA exacta con retroalimentación inmediata
- Zona de estudio > Plexo braquial: muestra origen radicular (C5-C6, C5-T1, etc.) en el esquema SVG y tabla nueva con 5 ramas
- Sin errores de consola ni hidratación, lint limpio, responsive móvil OK

Stage Summary:
- Bug de imagen resuelto: placa multi-punto ahora es UNA pregunta con varios campos, imagen carga una sola vez
- Validación estricta: CORRECTA solo cuando la respuesta realmente coincide (exacta/sinónimo/fuzzy-typo con mismo # palabras)
- Plexo braquial enriquecido con origen radicular de las 5 ramas terminales
- Auto-verificación con Agent Browser exitosa en los 3 modos

---
Task ID: R14-R17 (Revisión 3: bug imagen en práctica + lightbox en revisión examen)
Agent: main
Task: Arreglar imagen que no carga en revisión de práctica + añadir lightbox para ver imágenes grandes en revisión de examen

Work Log:
- Bug raíz en DriveImage: cuando el componente se re-monta (key cambia en PracticeMode al pasar de "answering" a "review"), el estado loaded arranca en false. Si la imagen está en caché del navegador, el <img> queda complete antes de que React adjunte onLoad, por lo que onLoad nunca dispara y loaded se queda en false → placeholder "CARGANDO…" infinito.
- Fix en DriveImage: 
  · Efecto al cambiar src: comprueba img.complete && img.naturalWidth > 0 y si es así, setLoaded(true)
  · Ref callback imgCallbackRef: detecta imágenes completas justo al montar el <img> (doble seguridad para imágenes en caché)
- Creado componente ImageLightbox: modal fullscreen con ImageViewer (zoom/pan), botón Cerrar, cierre con Esc, bloqueo de scroll del body, título opcional
- Integrado lightbox en ExamReview: cada imagen de placa ahora es un <button> con hover "Ver grande" que abre el lightbox con la imagen a tamaño completo + zoom/pan

Verificación con Agent Browser:
- Práctica: P27 responde "arteria subclavia" (CORRECTA) + "nervio musculocutaneo" (PARCIAL) → al pasar a review la imagen carga correctamente (imgComplete: true, natW: 1000, opacity: 1, sin "CARGANDO") → bug resuelto
- Práctica: al avanzar a siguiente placa, la imagen también carga en modo answering
- Examen revisión: clic en imagen de placa → abre lightbox con título "Placa P4 · Hombro y Axila", botones Acercar/Alejar/Restablecer, indicador de zoom, botón Cerrar
- Examen revisión: zoom funciona (100% → 180% tras 2 clics en Acercar)
- Examen revisión: Esc cierra el lightbox correctamente
- Sin errores de consola, lint limpio, responsive móvil OK

Stage Summary:
- Bug de imagen en práctica resuelto: detección de imágenes en caché vía img.complete + ref callback
- Lightbox añadido en revisión de examen: clic en imagen → visor fullscreen con zoom/pan
- Auto-verificación con Agent Browser exitosa en ambos flujos

---
Task ID: R18-R19 (Revisión 4: color BRAZO P02 a2 + lightbox en Zona de Estudio)
Agent: main
Task: Corregir color del punto a2 de BRAZO P02 (Celeste → Rosado) y añadir lightbox con zoom en Zona de Estudio

Work Log:
- Corregido color del punto a2 de BRAZO_P02 en anatomy-data.ts: "Celeste" → "Rosado" (la imagen real usa rosado, no celeste; el nombre del archivo del Drive tenía "Celeste" pero causaba confusión)
- Añadido lightbox (ImageLightbox) en el repositorio de la Zona de Estudio:
  · Importados ZoomIn, ImageLightbox, y tipo Plate en StudyZone
  · Estado lightboxPlate en componente Repository
  · Cada imagen de placa ahora es un <button> con overlay hover "🔍 Ver grande" que abre el lightbox con zoom/pan
  · Componente ImageLightbox al final de Repository (mismo patrón que en ExamReview)

Verificación con Agent Browser:
- Zona de Estudio > Repositorio > filtrar BRAZO > buscar "P02": punto A2 ahora muestra "Rosado" (antes "Celeste") ✓
- Clic en imagen de placa en repositorio → abre lightbox con título "Placa P2 · Brazo", botón Cerrar, 3 botones de zoom, imagen cargada (1000px) ✓
- Zoom funciona (100% → 180% tras 2 clics en Acercar) ✓
- Esc cierra el lightbox ✓
- Sin errores de consola, lint limpio

Stage Summary:
- Color BRAZO P02 a2 corregido: Celeste → Rosado
- Lightbox con zoom/pan añadido en Zona de Estudio (mismo visor que en revisión de examen)
- Auto-verificación con Agent Browser exitosa
