// Convierte la fecha ISO del backend a un texto legible en la zona horaria del navegador
export function formatearFecha(iso: string | null): string {
  if (!iso) return ''
  return new Date(iso).toLocaleString('es-HN', { dateStyle: 'short', timeStyle: 'short' })
}