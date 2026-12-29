import { useState } from 'react'
import type { FormEvent } from 'react'
import { mensajeError } from '../api/client'
import type { Rol } from '../types'

export interface DatosUsuario {
  nombre: string
  correo: string
  contrasena: string
  rol: Rol
}

interface Props {
  titulo: string
  esNuevo: boolean // al crear la contraseña es obligatoria; al editar es opcional
  inicial?: Partial<DatosUsuario>
  onGuardar: (datos: DatosUsuario) => Promise<void>
  onCancelar: () => void
}

export default function FormularioUsuario({ titulo, esNuevo, inicial, onGuardar, onCancelar }: Props) {
  const [nombre, setNombre] = useState(inicial?.nombre ?? '')
  const [correo, setCorreo] = useState(inicial?.correo ?? '')
  const [contrasena, setContrasena] = useState('')
  const [rol, setRol] = useState<Rol>(inicial?.rol ?? 'CONSULTA')
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()

    if (!nombre.trim()) {
      setError('El nombre es obligatorio')
      return
    }
    if (!correo.includes('@')) {
      setError('Escribe un correo válido')
      return
    }
    if (esNuevo && !contrasena) {
      setError('La contraseña es obligatoria')
      return
    }
    if (contrasena && contrasena.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres')
      return
    }

    setGuardando(true)
    setError(null)
    try {
      await onGuardar({ nombre: nombre.trim(), correo: correo.trim(), contrasena, rol })
    } catch (e) {
      setError(mensajeError(e))
      setGuardando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <h2>{titulo}</h2>

      <label className="campo">
        Nombre
        <input value={nombre} onChange={(e) => setNombre(e.target.value)} autoFocus />
      </label>

      <label className="campo">
        Correo
        <input
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          autoComplete="off"
        />
      </label>

      <label className="campo">
        {esNuevo ? 'Contraseña (mínimo 8 caracteres)' : 'Nueva contraseña (déjala vacía para no cambiarla)'}
        <input
          type="password"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          autoComplete="new-password"
        />
      </label>

      <label className="campo">
        Rol
        <select value={rol} onChange={(e) => setRol(e.target.value as Rol)}>
          <option value="CONSULTA">CONSULTA: solo busca y ve</option>
          <option value="ADMIN">ADMIN: administra todo</option>
        </select>
      </label>

      {error && <p className="aviso aviso-error">{error}</p>}

      <div className="acciones">
        <button type="submit" className="boton" disabled={guardando}>
          {guardando ? 'Guardando…' : 'Guardar'}
        </button>
        <button type="button" className="boton boton-secundario" onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  )
}