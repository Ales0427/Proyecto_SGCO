import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'

// Estructura común de las pantallas con sesión: encabezado + contenido
export default function Layout() {
  const { sesion, esAdmin, logout } = useAuth()
  const navegar = useNavigate()

  function salir() {
    logout()
    navegar('/login', { replace: true })
  }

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
          {esAdmin && <NavLink to="/usuarios">Usuarios</NavLink>}
        </nav>
        <div className="usuario-sesion">
          <span>
            {sesion?.nombre} <span className="insignia-rol">{sesion?.rol}</span>
          </span>
          <NavLink to="/cuenta/contrasena">Contraseña</NavLink>
          <button className="boton-salir" onClick={salir}>
            Salir
          </button>
        </div>
      </header>
      <main className="contenido">
        <Outlet />
      </main>
    </>
  )
}