import { useState } from 'react'
import type { FormEvent } from 'react'
import { cambiarContrasena } from '../api/auth'
import { mensajeError } from '../api/client'

export default function CambiarContrasena() {
  const [actual, setActual] = useState('')
  const [nueva, setNueva] = useState('')
  const [confirmar, setConfirmar] = useState('')
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [listo, setListo] = useState(false)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setListo(false)

    if (nueva.length < 8) {
      setError('La nueva contraseña debe tener al menos 8 caracteres')
      return
    }
    if (nueva !== confirmar) {
      setError('La confirmación no coincide con la nueva contraseña')
      return
    }

    setGuardando(true)
    setError(null)
    try {
      await cambiarContrasena({ actual, nueva })
      setActual('')
      setNueva('')
      setConfirmar('')
      setListo(true)
    } catch (e) {
      setError(mensajeError(e))
    } finally {
      setGuardando(false)
    }
  }

  return (
    <section>
      <h1>Cambiar contraseña</h1>
      <form className="formulario" onSubmit={enviar}>
        <label className="campo">
          Contraseña actual
          <input
            type="password"
            value={actual}
            onChange={(e) => setActual(e.target.value)}
            autoComplete="current-password"
          />
        </label>
        <label className="campo">
          Nueva contraseña (mínimo 8 caracteres)
          <input
            type="password"
            value={nueva}
            onChange={(e) => setNueva(e.target.value)}
            autoComplete="new-password"
          />
        </label>
        <label className="campo">
          Confirmar nueva contraseña
          <input
            type="password"
            value={confirmar}
            onChange={(e) => setConfirmar(e.target.value)}
            autoComplete="new-password"
          />
        </label>

        {error && <p className="aviso aviso-error">{error}</p>}
        {listo && <p className="aviso">Contraseña actualizada correctamente.</p>}

        <button type="submit" className="boton" disabled={guardando}>
          {guardando ? 'Guardando…' : 'Cambiar contraseña'}
        </button>
      </form>
    </section>
  )
}