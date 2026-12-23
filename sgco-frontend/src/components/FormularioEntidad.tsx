import { useState } from 'react'
import type { FormEvent } from 'react'
import { mensajeError } from '../api/client'

export interface DatosEntidad {
  codigo: string
  nombre: string
  descripcion: string
  orden: number
}

interface Props {
  titulo: string
  conOrden?: boolean
  conCodigo?: boolean
  inicial?: Partial<DatosEntidad>
  onGuardar: (datos: DatosEntidad) => Promise<void>
  onCancelar: () => void
}

// Formulario reutilizable para aplicaciones, flujos, pasos y errores
export default function FormularioEntidad({
  titulo,
  conOrden = false,
  conCodigo = false,
  inicial,
  onGuardar,
  onCancelar,
}: Props) {
  const [codigo, setCodigo] = useState(inicial?.codigo ?? '')
  const [nombre, setNombre] = useState(inicial?.nombre ?? '')
  const [descripcion, setDescripcion] = useState(inicial?.descripcion ?? '')
  const [orden, setOrden] = useState(String(inicial?.orden ?? 1))
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    const ordenNumero = Number(orden)

    if (!nombre.trim()) {
      setError('El nombre es obligatorio')
      return
    }
    if (conOrden && (!Number.isInteger(ordenNumero) || ordenNumero < 1)) {
      setError('El orden debe ser un número entero positivo')
      return
    }

    setGuardando(true)
    setError(null)
    try {
      await onGuardar({
        codigo: codigo.trim(),
        nombre: nombre.trim(),
        descripcion: descripcion.trim(),
        orden: ordenNumero,
      })
    } catch (e) {
      setError(mensajeError(e))
      setGuardando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <h2>{titulo}</h2>

      {conCodigo && (
        <label className="campo">
          Código (opcional)
          <input value={codigo} onChange={(e) => setCodigo(e.target.value)} maxLength={50} />
        </label>
      )}

      <label className="campo">
        Nombre
        <input value={nombre} onChange={(e) => setNombre(e.target.value)} autoFocus />
      </label>

      <label className="campo">
        Descripción
        <textarea
          rows={3}
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />
      </label>

      {conOrden && (
        <label className="campo">
          Orden
          <input
            type="number"
            min={1}
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
          />
        </label>
      )}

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