import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api',
})

// Convierte cualquier error en un mensaje legible para mostrar al usuario
export function mensajeError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'No se pudo conectar con el servidor'
    }
    const datos = error.response.data as
      | { detail?: string; campos?: Record<string, string> }
      | undefined
    if (datos?.campos) {
      return Object.entries(datos.campos)
        .map(([campo, mensaje]) => `${campo}: ${mensaje}`)
        .join(', ')
    }
    if (datos?.detail) {
      return datos.detail
    }
  }
  return 'Ocurrió un error inesperado'
}