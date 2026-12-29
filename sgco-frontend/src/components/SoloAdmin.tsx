import type { ReactNode } from 'react'
import { useAuth } from '../auth/useAuth'

// Muestra su contenido solo si el usuario es ADMIN.
// Es una comodidad visual: la seguridad real la aplica el backend.
export default function SoloAdmin({ children }: { children: ReactNode }) {
  const { esAdmin } = useAuth()
  return esAdmin ? <>{children}</> : null
}