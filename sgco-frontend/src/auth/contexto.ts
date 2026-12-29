import { createContext } from 'react'
import type { Sesion } from './sesion'

export interface ValorAuth {
  sesion: Sesion | null
  esAdmin: boolean
  login: (correo: string, contrasena: string) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<ValorAuth | null>(null)
