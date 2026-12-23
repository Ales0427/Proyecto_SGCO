// Orden sugerido para un elemento nuevo: el mayor existente + 1
export function siguienteOrden(elementos: { orden: number }[]): number {
  return elementos.length === 0 ? 1 : Math.max(...elementos.map((e) => e.orden)) + 1
}
