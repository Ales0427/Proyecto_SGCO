import { useState } from 'react'
import type { FormEvent } from 'react'
import { mensajeError } from '../api/client'

interface Props {
  titulo: string
  inicial?: string
  onGuardar: (descripcion: string) => Promise<void>
  onCancelar: () => void
}

// Formulario de una solución: solo lleva el texto
export default function FormularioSolucion({ titulo, inicial = '', onGuardar, onCancelar }: Props) {
  const [descripcion, setDescripcion] = useState(inicial)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    if (!descripcion.trim()) {
      setError('Escribe la solución')
      return
    }
    setGuardando(true)
    setError(null)
    try {
      await onGuardar(descripcion.trim())
    } catch (e) {
      setError(mensajeError(e))
      setGuardando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <h2>{titulo}</h2>
      <label className="campo">
        Descripción de la solución
        <textarea
          rows={4}
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          autoFocus
        />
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