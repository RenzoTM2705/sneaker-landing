/** Paleta tomada de la zapatilla (mediasuela naranja→menta, upper blanco/rosado) + complementarios de alto contraste. */
export const palette = {
  ink: '#120826',
  cream: '#fff3e4',
  orange: '#ff7a2f',
  tangerine: '#ffb547',
  mint: '#35e6c8',
  blush: '#ff9ec0',
  violet: '#7a4dff',
  cobalt: '#2546ff',
  deep: '#3b1590',
} as const

export type Halo = [inner: string, outer: string]
