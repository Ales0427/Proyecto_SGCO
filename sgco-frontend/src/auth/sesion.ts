import type { LoginResponse, Rol } from '../types'

const CLAVE = 'sgco.sesion'

export interface Sesion {
  token: string
  nombre: string
  correo: string
  rol: Rol
  expiraEn: number // milisegundos desde 1970, para saber si ya caducó
}

export function guardarSesion(respuesta: LoginResponse): Sesion {
  const sesion: Sesion = {
    token: respuesta.token,
    nombre: respuesta.nombre,
    correo: respuesta.correo,
    rol: respuesta.rol,
    expiraEn: Date.now() + respuesta.expiraEnMinutos * 60_000,
  }
  sessionStorage.setItem(CLAVE, JSON.stringify(sesion))
  return sesion
}

export function leerSesion(): Sesion | null {
  const texto = sessionStorage.getItem(CLAVE)
  if (!texto) return null
  try {
    const sesion = JSON.parse(texto) as Sesion
    if (sesion.expiraEn <= Date.now()) {
      borrarSesion()
      return null
    }
    return sesion
  } catch {
    borrarSesion()
    return null
  }
}

export function borrarSesion() {
  sessionStorage.removeItem(CLAVE)
}