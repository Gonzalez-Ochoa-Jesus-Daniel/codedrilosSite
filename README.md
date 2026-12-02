# CodeDrilos

Sitio del equipo CodeDrilos, un grupo de desarrollo en Puebla que construye
aplicaciones web y sistemas internos para empresas.

La página presenta los servicios del equipo, el trabajo que ya está en
producción y una forma directa de contactarlos.

## Stack

- **Next.js 16** (App Router) y **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- Tipografías: Bricolage Grotesque, Plus Jakarta Sans y JetBrains Mono vía `next/font`

## Decisiones de diseño

El tema es índigo profundo (`#1E1A4D`) como superficie, sobre un fondo más
oscuro para que el color se lea iluminado. El acento es cian y violeta.

Los efectos están hechos en **CSS y Canvas 2D**, sin librerías 3D:

| Efecto | Implementación |
|---|---|
| Aurora de fondo | Gradientes con `blur` y `@keyframes` |
| Grano de película | `feTurbulence` en SVG como `background-image` |
| Cuadrícula de puntos | Canvas 2D con `requestAnimationFrame` |
| Brillo del titular | `background-clip: text` animado |
| Borde con chispa | `conic-gradient` con `@property` para animar el ángulo |
| Marquee del stack | `@keyframes` con `translateX` |

Dos reglas que sigue todo el sitio:

1. **Nada se oculta esperando a JavaScript.** Ningún elemento arranca en
   `opacity: 0` dependiendo de un script; si algo falla, el contenido se ve.
2. **`prefers-reduced-motion` se respeta.** El canvas dibuja un solo cuadro y
   las animaciones se desactivan.

## Correr el proyecto

```bash
npm install
npm run dev
```

Queda en <http://localhost:3000>.

```bash
npm run build    # compilación de producción
npm run lint     # ESLint
```

## Notas

- El logo se sirve sin pasar por `next/image` porque el optimizador se
  atascaba con las variantes que piden los celulares por su densidad de
  pantalla. Va pre-dimensionado a 384px.
- La página se genera estática, así que se puede desplegar en cualquier lado.

## Contacto

- Correo: <codedrilossite@gmail.com>
- WhatsApp: [+52 249 116 3536](https://wa.me/522491163536)
