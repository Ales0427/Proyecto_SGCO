import { Link, NavLink, Route, Routes } from 'react-router-dom'
import AplicacionDetalle from './pages/AplicacioneDetalle'
import Aplicaciones from './pages/Aplicaciones'
import Buscador from './pages/Buscador'
import FlujoDetalle from './pages/FlujoDetalle'
import PasoDetalle from './pages/PasoDetalle'

export default function App() {
  return (
    <>
      <header className="encabezado">
        <Link to="/" className="marca">
          SGCO
        </Link>
        <nav className="menu">
          <NavLink to="/" end>
            Buscar
          </NavLink>
          <NavLink to="/aplicaciones">Aplicaciones</NavLink>
        </nav>
      </header>
      <main className="contenido">
        <Routes>
          <Route path="/" element={<Buscador />} />
          <Route path="/aplicaciones" element={<Aplicaciones />} />
          <Route path="/aplicaciones/:id" element={<AplicacionDetalle />} />
          <Route path="/flujos/:id" element={<FlujoDetalle />} />
          <Route path="/pasos/:id" element={<PasoDetalle />} />
        </Routes>
      </main>
    </>
  )
}
