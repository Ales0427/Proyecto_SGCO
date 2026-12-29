import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'

// Protege un grupo de rutas: sin sesión va al login; si exige ADMIN, valida el rol
export default function RutaProtegida({ soloAdmin = false }: { soloAdmin?: boolean }) {
  const { sesion, esAdmin } = useAuth()
  const ubicacion = useLocation()

  if (!sesion) {
    return <Navigate to="/login" replace state={{ desde: ubicacion.pathname }} />
  }
  if (soloAdmin && !esAdmin) {
    return <Navigate to="/" replace />
  }
  return <Outlet />
}