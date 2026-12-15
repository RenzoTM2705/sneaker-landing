# Kíneta Vuelo 01 — landing 3D de prueba

Landing con una zapatilla 3D como hero. Al hacer scroll la zapatilla alterna de lado y rota para mostrar suela, upper, talón y mediasuela mientras aparecen sus descripciones. Se puede arrastrar para girarla (vuelve sola a su pose).

Marca, textos y cifras son ficticios.

## Stack

Vite · React · TypeScript · three · @react-three/fiber · @react-three/drei · GSAP ScrollTrigger

## Uso

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # tsc + build de producción en dist/
pnpm lint
```

## Estructura

| Ruta | Qué hace |
| --- | --- |
| `src/content.ts` | Textos, cifras, lado del texto y pose de cada sección |
| `src/scroll/keyframes.ts` | Poses de la zapatilla (x/y en fracción del viewport, rotaciones en radianes) |
| `src/scroll/useScrollChoreography.ts` | Timeline de GSAP ligado al scroll + aparición de textos |
| `src/components/ShoeRig.tsx` | Aplica la pose con amortiguación; en móvil la centra arriba |
| `src/components/Scene.tsx` | Luces, entorno de estudio local, sombras y arrastre |
| `src/components/Shoe.tsx` | Carga `public/models/shoe.glb` |

## Cambiar el modelo

1. Optimiza el `.glb` (meshopt + texturas WebP):

   ```bash
   pnpm dlx @gltf-transform/cli optimize origen.glb public/models/shoe.glb --compress meshopt --texture-compress webp --texture-size 2048
   ```

2. Ajusta la escala en `Shoe.tsx` para que mida ~2 unidades de largo.
3. Revisa las poses en `keyframes.ts`: dependen de hacia dónde mire la punta del modelo (aquí, −X).

## Añadir una sección

Agrega un objeto a `features` en `src/content.ts` con su `side` (`left`/`right`) y una pose de `keyframes.ts`. Cada sección mide 100vh y el timeline reparte un tramo por sección automáticamente.
