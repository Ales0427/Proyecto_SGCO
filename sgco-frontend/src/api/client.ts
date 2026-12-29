import axios from 'axios'
import { borrarSesion, leerSesion } from '../auth/sesion'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api',
})

// Antes de cada petición: agrega el token, si hay sesión
api.interceptors.request.use((config) => {
  const sesion = leerSesion()
  if (sesion) {
    config.headers.Authorization = `Bearer ${sesion.token}`
  }
  return config
})

// Después de cada respuesta: si el token caducó o no es válido, vuelve al login
api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    const esLogin = String(error.config?.url ?? '').includes('/auth/login')
    if (axios.isAxiosError(error) && error.response?.status === 401 && !esLogin) {
      borrarSesion()
      window.location.assign('/login')
    }
    return Promise.reject(error)
  },
)

// Convierte cualquier error en un mensaje legible para mostrar al usuario
export function mensajeError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'No se pudo conectar con el servidor'
    }
    if (error.response.status === 403) {
      return 'No tienes permiso para realizar esta acción'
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