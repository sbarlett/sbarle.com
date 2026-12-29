# sbarle.com

Mi web personal: una página minimalista, en español y en inglés, con 64 cubitos que arman otra figura cada vez que tocás «ver qué pasa».

**[sbarle.com](https://sbarle.com)**

## Cómo está hecha

- Next.js, React, TypeScript y Tailwind CSS.
- Las figuras se dibujan en un `canvas` 2D, sin librerías 3D: la proyección, el movimiento y el orden de los cubitos están en `src/lib/figures`.
- Los textos de los dos idiomas viven en un solo lugar: `src/content/profile.ts`.
- Se puede usar con teclado y respeta la preferencia de reducir movimiento.

## Correrla

```bash
npm install
npm run dev
```
