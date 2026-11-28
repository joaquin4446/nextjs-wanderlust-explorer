# Informe de auditoría QA — Wanderlust Explorer

**Auditoría:** 27 de noviembre de 2026  
**Versión auditada:** `300d3fd` (`main`, publicado en `origin/main`)  
**Alcance:** 12 criterios académicos 4Geeks Academy, funcionalidades especiales, integridad de datos, validación estática y navegación responsive.

## Resumen ejecutivo

Las cinco rutas están implementadas y se verificaron los flujos principales con el navegador integrado. Las 100 experiencias tienen IDs únicos, las cinco categorías permitidas están representadas (20 experiencias cada una), y los filtros combinados conservan sus parámetros, sobreviven recarga y responden a Atrás/Adelante. Los favoritos se mantienen en estado React compartido, sin persistencia local ni gestor externo.

- **CUMPLE:** 12 criterios
- **NO CUMPLE:** 0 criterios
- **REQUIERE PRUEBA MANUAL:** 0 criterios
- **Criterios con evidencia parcialmente sujeta al entorno:** la revisión visual se hizo con viewport Playwright y navegador integrado en la aplicación local; no equivale a pruebas en todos los navegadores/dispositivos físicos.

## Revisión inicial

- `README.md` leído completo. Antes de esta auditoría describía páginas y funcionalidades ya implementadas como “previstas” o “todavía no implementadas”, lo que era inexacto. Se actualizó esa descripción y se conservó la sección Design References existente.
- `package.json`: Next.js 16.4.6, React 19.3.0, TypeScript y Tailwind CSS; no hay Redux, Zustand ni librerías externas de estado declaradas.
- `next.config.ts`: configuración tipada de Next.js, Cache Components y Partial Prefetching activados y loader de Tailwind Turbopack.
- Revisadas las carpetas `src/app`, `src/components`, `src/hooks`, `src/types` y `src/data`, incluyendo páginas, layout, provider, tarjetas, búsqueda, filtros, hook y páginas de detalle/favoritos/perfil.
- Datos: 100 registros, 100 IDs únicos, sin categorías inválidas; 20 por categoría: Adventure, Culture, Food, Wellness y Nature. `imageUrl` se genera para los registros desde la categoría.
- Git inicial: rama `main`; `HEAD` y `origin/main` en `300d3fd`; los comandos iniciales `git status --short` y `git diff --check` no reportaron cambios antes de la auditoría.

## Criterios oficiales

| # | Criterio | Estado | Evidencia |
|---|---|---|---|
| 1 | Cinco páginas y navegación | **CUMPLE** | Home `/`, Explorer `/experiences`, detalle `/experiences/[id]`, Favoritos `/favorites` y Perfil `/profile` están presentes. `Link` de Next.js se usa en navegación y tarjetas. Browser: Home → Explorer conserva la entrada de navegación del documento (sin recarga completa); se comprobaron rutas internas. |
| 2 | Búsqueda por regex | **CUMPLE** | `src/hooks/useExperiences.ts` escapa metacaracteres con `escapeRegExp` y construye regex `i` sobre título. La búsqueda `[` no produjo excepción; la búsqueda inexistente mostró “No se encontraron resultados”. |
| 3 | Filtros combinados | **CUMPLE** | `useExperiences` calcula búsqueda, categoría y destino, y retorna la intersección `matchesSearch && matchesCategory && matchesDestination`. Query `Tour` + `Food` + `Bangkok` devolvió un resultado; una combinación sin coincidencias mostró estado vacío sin error. |
| 4 | Sincronización con URL | **CUMPLE** | `ExplorerPage` lee y actualiza `search`, `category`, `destination` mediante `useSearchParams` y `URLSearchParams`; cambios conservan los demás parámetros. La navegación usa `router.push/replace` y no recarga el documento. |
| 5 | Prefill desde URL | **CUMPLE** | URL directa con `?search=Tour&category=Food&destination=Bangkok` pobló input, botón y select y devolvió un resultado. Atrás/Adelante restauraron filtros y selección. Reload mantuvo los tres valores por la URL. |
| 6 | useEffect | **CUMPLE** | Añadido `useEffect` acotado en `ExperienceBookingCard` para registrar Escape solo mientras el diálogo está abierto, retirar el listener al cerrar/desmontar y depender de `showConfirmation`. Prueba de navegador: el diálogo se abrió y cerró con Escape. Sin efecto ejecutado continuamente ni bucle. |
| 7 | useState y favoritos | **CUMPLE** | `FavoritesProvider` conserva `favoriteIds` en `useState`, compartido por Layout/Context. `ExperienceCard` recibe `experience`, `isFavorite`, `onToggleFavorite`. Se probaron dos favoritos, sincronización del Navbar, lista y Perfil; quitar uno actualizó todos a uno. Detalle también comparte el estado. Reload reinicia los favoritos a cero de forma esperada. No localStorage, Redux ni Zustand. |
| 8 | Custom hook | **CUMPLE** | `src/hooks/useExperiences.ts` encapsula búsqueda regex, filtros de categoría/destino, AND y memoización; no es una abstracción decorativa. |
| 9 | Arquitectura de componentes | **CUMPLE** | Responsabilidades separadas entre `Navbar`, `ExperienceCard`, `SearchBar`, `FilterBar`, `ExplorerPage`, componentes de detalle y provider. Las páginas delegan presentación/estado compartido en componentes dedicados. |
| 10 | TypeScript | **CUMPLE** | `Experience` y `ExperienceCategory` están definidos; props, filtros, contexto y rutas están tipados. Búsqueda de `any` en `src` sin usos de tipo `any` encontrados. `npx tsc --noEmit` pasó. |
| 11 | Responsive | **CUMPLE** | Cinco páginas comprobadas a ancho móvil (viewport configurado a 375 px; navegador reportó ancho de layout 360–375 px) y escritorio (1440 px). No hubo overflow horizontal global. Controles de filtros son utilizables/scrollables en móvil y los enlaces/tarjetas se adaptan a una columna. |
| 12 | Design References | **CUMPLE** | README tiene sección `Design References` con tres interfaces reales enlazadas (GetYourGuide, Klook, Viator) y una breve explicación de influencia en búsqueda, tarjetas, categorías y organización de resultados, distinguiendo la identidad propia. |

## Pruebas funcionales especiales

| Comprobación | Resultado | Evidencia |
|---|---|---|
| Exactamente 100 experiencias e IDs únicos | **OK** | Conteo del literal de datos: 100 / 100 únicos. |
| Cinco categorías válidas | **OK** | 20 por categoría; ninguna fuera del conjunto esperado. |
| 100 resultados iniciales | **OK** | Explorer limpio mostró 100 tarjetas. |
| Búsqueda sin coincidencias | **OK** | Mostró “No se encontraron resultados”. |
| Regex con metacaracter | **OK** | Query `[` actualizó URL codificada y presentó vacío sin romper la página. |
| Limpiar filtros | **OK** | Limpió URL y controles y restauró las 100 tarjetas. |
| Query válida inicializa controles/resultados | **OK** | `search=Tour&category=Food&destination=Bangkok`: prefill correcto, un resultado. |
| Combinación sin coincidencias | **OK** | Mostró vacío, contador cero y controles operativos. |
| Tarjetas abren el detalle correspondiente | **OK** | Tarjeta “Tour gastronómico callejero” apuntó a `/experiences/exp-002`; también comprobado desde enlaces de tarjeta en favoritos. |
| ID inexistente | **OK** | `/experiences/not-a-real-id` mostró “Experiencia no encontrada” y enlace para volver a explorar. |
| Dos favoritos y contadores compartidos | **OK** | Navbar = 2, Favoritos = 2 tarjetas y Perfil = 2. |
| Quitar un favorito | **OK** | Navbar = 1, Favoritos = 1 tarjeta y Perfil = 1. |
| Persistencia en navegación interna | **OK** | El estado compartido sobrevivió navegación entre Explorer, Favoritos y Perfil. |
| Reinicio permitido al recargar | **OK** | Tras recargar, Navbar regresó a cero; es coherente con no requerir persistencia. |
| Navegación SPA sin recarga | **OK** | El número de entradas de navegación del documento permaneció igual al navegar Home → Explorer. |
| Viewports móvil y desktop | **OK** | Las cinco rutas sin overflow horizontal global en viewport móvil y escritorio. |

## Errores detectados y correcciones realizadas

1. **README desactualizado:** afirmaba que las páginas y funciones aún no estaban implementadas y describía rutas/arquitectura como previstas. Se actualizaron el resumen, encabezados y descripción de filtros/estado al estado real. Se mantuvo intacta la sección de referencias de diseño.
2. **Criterio useEffect:** no se encontró un `useEffect` en el código fuente inicial. Para cumplir el criterio de forma funcional y no decorativa, `ExperienceBookingCard` ahora cierra el diálogo de disponibilidad con Escape y limpia el event listener correctamente.
3. No se detectaron errores en datos, navegación, filtros, estado de favoritos o responsive que requirieran otras correcciones. No se modificaron los datos ni se instalaron dependencias.

## Validaciones técnicas

| Validación | Resultado |
|---|---|
| `npx tsc --noEmit` | **OK** — terminó sin errores. |
| `npm run lint` | **OK** — ESLint terminó sin errores. |
| `npm run build` | **OK** — Next.js compiló, completó TypeScript y generó las 108 páginas estáticas/partials; `/favorites` y `/profile` incluidas. |
| `git diff --check` | **OK** — sin errores de whitespace. Git informó solamente advertencia de conversión LF→CRLF de README en Windows, no error de diff. |
| Gestores externos de estado | **OK** — `package.json` y árbol instalado no contienen Redux ni Zustand. React Context + `useState` es la fuente compartida. |

## Pruebas manuales pendientes

Ninguna prueba de aceptación definida en esta auditoría quedó pendiente de ejecución en el navegador integrado. La matriz física de dispositivos/navegadores reales (Safari iOS, Chrome Android, distintos tamaños y tecnologías asistivas) no se ejecutó y queda fuera de esta verificación local; se recomienda antes de una publicación de producción.

## Archivos modificados durante la auditoría

- `README.md`
- `src/components/ExperienceBookingCard.tsx`

No se modificó `src/data/experiences.ts`. No se realizó commit ni push.
