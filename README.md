# Wanderlust Explorer

Aplicación académica interactiva de experiencias de viaje, construida con Next.js App Router, React, TypeScript y Tailwind CSS. En esta etapa preparamos el modelo de datos y las decisiones de diseño; las páginas y funcionalidades se implementarán posteriormente.

## Design References

Estas plataformas se consultan como referencias de patrones de producto, no como material para copiar. Wanderlust Explorer tendrá identidad, contenidos y componentes propios; no se reproducirán logos ni material de marca.

1. [GetYourGuide](https://www.getyourguide.com/) — inspiración para búsqueda, tarjetas de actividades, valoraciones y precios.
2. [Klook](https://www.klook.com/experiences/) — inspiración para categorías, descubrimiento de experiencias y navegación visual.
3. [Viator](https://www.viator.com/) — inspiración para organización de resultados, destinos y jerarquía de información.

### Identidad visual propuesta

Una identidad editorial y aventurera propia: azul noche para títulos y navegación, turquesa para acciones y elementos destacados, fondos claros y cálidos para facilitar la lectura, y acentos coral para llamadas de atención. La fotografía de destinos y una composición espaciosa completarán el lenguaje visual sin imitar las marcas de referencia.

## Modelo de datos

- `src/types/experience.ts` define `ExperienceCategory` (`Adventure`, `Culture`, `Food`, `Wellness`, `Nature`) e interfaz `Experience`.
- `src/data/experiences.ts` exporta 100 experiencias locales, sin dependencia de API o backend. Las imágenes son placeholders remotos reutilizables por categoría.

## Rutas previstas

- `/` — inicio y acceso al descubrimiento.
- `/experiences` — exploración, búsqueda y resultados filtrables.
- `/experiences/[id]` — detalle de una experiencia identificada por su ID.
- `/favorites` — experiencias guardadas por la persona usuaria.
- `/profile` — perfil y preferencias.

## Arquitectura de componentes prevista

- `Navbar`: navegación global y acceso a favoritos y perfil.
- `SearchBar`: búsqueda por título.
- `FilterBar`: filtros combinables por categoría y destino.
- `ExperienceCard`: resumen reutilizable con imagen, destino, valoración y precio.
- Un custom hook reutilizable centralizará el filtrado; los componentes de presentación mantendrán responsabilidades acotadas.

## Estado y filtrado previstos

Los filtros se reflejarán en query parameters y se leerán con `useSearchParams`, de modo que los resultados puedan compartirse y restaurarse al navegar. La búsqueda usará una expresión regular case-insensitive después de escapar los caracteres especiales introducidos por el usuario; categoría y destino se aplicarán de forma combinable. Los favoritos se mantendrán con `useState` en un nivel superior y se compartirán entre rutas usando herramientas nativas de React (por ejemplo, Context), sin Redux ni Zustand. Los efectos futuros usarán dependencias explícitas y correctas. Estas funcionalidades y las cinco páginas todavía no están implementadas.

## Desarrollo

```bash
npm run dev
```

Validación estática:

```bash
npx tsc --noEmit
npm run lint
```
