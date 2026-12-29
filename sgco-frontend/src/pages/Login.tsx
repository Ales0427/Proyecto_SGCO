import { useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { mensajeError } from '../api/client'
import { useAuth } from '../auth/useAuth'

export default function Login() {
  const { sesion, login } = useAuth()
  const ubicacion = useLocation()
  const destino = (ubicacion.state as { desde?: string } | null)?.desde ?? '/'

  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [entrando, setEntrando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Si ya hay sesión, no tiene sentido mostrar el login
  if (sesion) {
    return <Navigate to={destino} replace />
  }

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    if (!correo.trim() || !contrasena) {
      setError('Escribe tu correo y tu contraseña')
      return
    }
    setEntrando(true)
    setError(null)
    try {
      await login(correo.trim(), contrasena)
      // Al guardarse la sesión, este componente se redibuja y redirige solo
    } catch (e) {
      setError(mensajeError(e))
      setEntrando(false)
    }
  }

  return (
    <div className="pagina-login">
      <form className="formulario tarjeta-login" onSubmit={enviar}>
        <h1>SGCO</h1>
        <p className="descripcion">Gestión del conocimiento operativo</p>

        <label className="campo">
          Correo
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            autoComplete="username"
            autoFocus
          />
        </label>

        <label className="campo">
          Contraseña
          <input
            type="password"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            autoComplete="current-password"
          />
        </label>

        {error && <p className="aviso aviso-error">{error}</p>}

        <button type="submit" className="boton" disabled={entrando}>
          {entrando ? 'Entrando…' : 'Iniciar sesión'}
        </button>
      </form>
    </div>
  )
}