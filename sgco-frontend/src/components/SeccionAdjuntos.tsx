import SoloAdmin from './SoloAdmin'
import { useCallback, useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'
import {
  eliminarAdjunto,
  listarAdjuntos,
  obtenerAdjunto,
  subirAdjunto,
} from '../api/adjuntos'
import { mensajeError } from '../api/client'
import type { Adjunto, AdjuntoDetalle } from '../types'
import VisorAdjunto from './VisorAdjunto'

export default function SeccionAdjuntos({ idPaso }: { idPaso: number }) {
  const [adjuntos, setAdjuntos] = useState<Adjunto[]>([])
  const [abierto, setAbierto] = useState<AdjuntoDetalle | null>(null)
  const [cargando, setCargando] = useState(true)
  const [subiendo, setSubiendo] = useState(false)
  const [mensaje, setMensaje] = useState<string | null>(null)

  const cargar = useCallback(async () => {
    try {
      setAdjuntos(await listarAdjuntos(idPaso))
      setMensaje(null)
    } catch (e) {
      setMensaje(mensajeError(e))
    } finally {
      setCargando(false)
    }
  }, [idPaso])

  useEffect(() => {
    cargar()
  }, [cargar])

  async function subir(evento: ChangeEvent<HTMLInputElement>) {
    const archivo = evento.target.files?.[0]
    evento.target.value = '' // permite volver a elegir el mismo archivo
    if (!archivo) return

    setSubiendo(true)
    try {
      await subirAdjunto(idPaso, archivo)
      await cargar()
    } catch (e) {
      setMensaje(mensajeError(e))
    } finally {
      setSubiendo(false)
    }
  }

  async function ver(adjunto: Adjunto) {
    // Si ya está abierto, se cierra
    if (abierto?.id === adjunto.id) {
      setAbierto(null)
      return
    }
    try {
      setAbierto(await obtenerAdjunto(adjunto.id))
    } catch (e) {
      setMensaje(mensajeError(e))
    }
  }

  async function borrar(adjunto: Adjunto) {
    if (!window.confirm(`¿Eliminar "${adjunto.nombreArchivo}"?`)) return
    try {
      await eliminarAdjunto(adjunto.id)
      if (abierto?.id === adjunto.id) setAbierto(null)
      await cargar()
    } catch (e) {
      setMensaje(mensajeError(e))
    }
  }

  return (
    <section className="seccion">
      <div className="barra-titulo">
        <h2>Adjuntos</h2>
        <SoloAdmin><label className="boton">
          {subiendo ? 'Subiendo…' : '+ Subir .md o .html'}
          <input
            type="file"
            accept=".md,.html"
            hidden
            disabled={subiendo}
            onChange={subir}
          />
        </label></SoloAdmin>
      </div>

      {mensaje && <p className="aviso aviso-error">{mensaje}</p>}
      {cargando && <p className="aviso">Cargando…</p>}
      {!cargando && !mensaje && adjuntos.length === 0 && (
        <p className="aviso">Este paso no tiene adjuntos.</p>
      )}

      <ul className="lista-resultados">
        {adjuntos.map((a) => (
          <li key={a.id} className="tarjeta fila-paso">
            <span>
              <span className="etiqueta">{a.tipo}</span>
              {a.nombreArchivo}
            </span>
            <span className="acciones">
              <button className="boton boton-chico" onClick={() => ver(a)}>
                {abierto?.id === a.id ? 'Cerrar' : 'Ver'}
              </button>
              <SoloAdmin><button className="boton boton-chico boton-peligro" onClick={() => borrar(a)}>
                Eliminar
              </button></SoloAdmin>
            </span>
          </li>
        ))}
      </ul>

      {abierto && <VisorAdjunto adjunto={abierto} />}
    </section>
  )
}