import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import RutaProtegida from './components/RutaProtegida'
import AplicacionDetalle from './pages/AplicacioneDetalle'
import Aplicaciones from './pages/Aplicaciones'
import Buscador from './pages/Buscador'
import CambiarContrasena from './pages/CambiarContrasena'
import FlujoDetalle from './pages/FlujoDetalle'
import Login from './pages/Login'
import PasoDetalle from './pages/PasoDetalle'
import Usuarios from './pages/Usuarios'



export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Todo lo de aquí dentro exige sesión */}
      <Route element={<RutaProtegida />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Buscador />} />
          <Route path="/aplicaciones" element={<Aplicaciones />} />
          <Route path="/aplicaciones/:id" element={<AplicacionDetalle />} />
          <Route path="/flujos/:id" element={<FlujoDetalle />} />
          <Route path="/pasos/:id" element={<PasoDetalle />} />
          <Route path="/cuenta/contrasena" element={<CambiarContrasena />} />

          {/* Solo para ADMIN */}
          <Route element={<RutaProtegida soloAdmin />}>
            <Route path="/usuarios" element={<Usuarios />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}