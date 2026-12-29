import { useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { iniciarSesion } from '../api/auth'
import { AuthContext } from './contexto'
import { borrarSesion, guardarSesion, leerSesion } from './sesion'
import type { Sesion } from './sesion'

export function AuthProvider({ children }: { children: ReactNode }) {
  // Al abrir la app se recupera la sesión guardada, si sigue vigente
  const [sesion, setSesion] = useState<Sesion | null>(() => leerSesion())

  const login = useCallback(async (correo: string, contrasena: string) => {
    const respuesta = await iniciarSesion({ correo, contrasena })
    setSesion(guardarSesion(respuesta))
  }, [])

  const logout = useCallback(() => {
    borrarSesion()
    setSesion(null)
  }, [])

  const valor = useMemo(
    () => ({ sesion, esAdmin: sesion?.rol === 'ADMIN', login, logout }),
    [sesion, login, logout],
  )

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}