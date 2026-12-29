import SoloAdmin from './SoloAdmin'
import { useCallback, useEffect, useState } from 'react'
import { mensajeError } from '../api/client'
import {
  actualizarError,
  actualizarSolucion,
  crearError,
  crearSolucion,
  eliminarError,
  eliminarSolucion,
  listarErrores,
} from '../api/errores'
import FormularioEntidad from './FormularioEntidad'
import type { DatosEntidad } from './FormularioEntidad'
import FormularioSolucion from './FormularioSolucion'
import type { ErrorPaso, Solucion } from '../types'

// Qué formulario está abierto, si hay alguno
type Formulario =
  | { tipo: 'nuevoError' }
  | { tipo: 'editarError'; error: ErrorPaso }
  | { tipo: 'nuevaSolucion'; error: ErrorPaso }
  | { tipo: 'editarSolucion'; solucion: Solucion }
  | null

export default function SeccionErrores({ idPaso }: { idPaso: number }) {
  const [errores, setErrores] = useState<ErrorPaso[]>([])
  const [cargando, setCargando] = useState(true)
  const [mensaje, setMensaje] = useState<string | null>(null)
  const [formulario, setFormulario] = useState<Formulario>(null)

  const cargar = useCallback(async () => {
    try {
      setErrores(await listarErrores(idPaso))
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

  async function guardarError(datos: DatosEntidad) {
    if (!formulario) return
    const cuerpo = {
      codigo: datos.codigo || null,
      nombre: datos.nombre,
      descripcion: datos.descripcion || null,
    }
    if (formulario.tipo === 'nuevoError') {
      await crearError(idPaso, cuerpo)
    } else if (formulario.tipo === 'editarError') {
      await actualizarError(formulario.error.id, cuerpo)
    }
    setFormulario(null)
    await cargar()
  }

  async function guardarSolucion(descripcion: string) {
    if (!formulario) return
    if (formulario.tipo === 'nuevaSolucion') {
      await crearSolucion(formulario.error.id, { descripcion })
    } else if (formulario.tipo === 'editarSolucion') {
      await actualizarSolucion(formulario.solucion.id, { descripcion })
    }
    setFormulario(null)
    await cargar()
  }

  async function borrarError(e: ErrorPaso) {
    const aviso =
      e.soluciones.length > 0
        ? `¿Eliminar el error "${e.nombre}" y sus ${e.soluciones.length} soluciones?`
        : `¿Eliminar el error "${e.nombre}"?`
    if (!window.confirm(aviso)) return
    try {
      await eliminarError(e.id)
      await cargar()
    } catch (err) {
      setMensaje(mensajeError(err))
    }
  }

  async function borrarSolucion(s: Solucion) {
    if (!window.confirm('¿Eliminar esta solución?')) return
    try {
      await eliminarSolucion(s.id)
      await cargar()
    } catch (err) {
      setMensaje(mensajeError(err))
    }
  }

  return (
    <section className="seccion">
      <div className="barra-titulo">
        <h2>Errores y soluciones</h2>
        <SoloAdmin>{!formulario && (
          <button className="boton" onClick={() => setFormulario({ tipo: 'nuevoError' })}>
            + Error
          </button>
        )}</SoloAdmin>
      </div>

      {mensaje && <p className="aviso aviso-error">{mensaje}</p>}

      {formulario?.tipo === 'nuevoError' && (
        <FormularioEntidad
          key="nuevo-error"
          titulo="Nuevo error"
          conCodigo
          onGuardar={guardarError}
          onCancelar={() => setFormulario(null)}
        />
      )}

      {cargando && <p className="aviso">Cargando…</p>}
      {!cargando && !mensaje && errores.length === 0 && (
        <p className="aviso">Este paso todavía no tiene errores registrados.</p>
      )}

      <ul className="lista-resultados">
        {errores.map((e) => (
          <li key={e.id} className="tarjeta">
            {formulario?.tipo === 'editarError' && formulario.error.id === e.id ? (
              <FormularioEntidad
                key={`editar-error-${e.id}`}
                titulo="Editar error"
                conCodigo
                inicial={{
                  codigo: e.codigo ?? '',
                  nombre: e.nombre,
                  descripcion: e.descripcion ?? '',
                }}
                onGuardar={guardarError}
                onCancelar={() => setFormulario(null)}
              />
            ) : (
              <>
                <p className="titulo">
                  {e.codigo && <span className="etiqueta">{e.codigo}</span>}
                  {e.nombre}
                </p>
                {e.descripcion && <p className="descripcion">{e.descripcion}</p>}
                <SoloAdmin><div className="acciones">
                  <button
                    className="boton boton-chico boton-secundario"
                    onClick={() => setFormulario({ tipo: 'editarError', error: e })}
                  >
                    Editar error
                  </button>
                  <button className="boton boton-chico boton-peligro" onClick={() => borrarError(e)}>
                    Eliminar error
                  </button>
                </div></SoloAdmin>
              </>
            )}

            <h3 className="subtitulo-seccion">Soluciones</h3>
            {e.soluciones.length === 0 && (
              <p className="aviso">Sin soluciones registradas.</p>
            )}

            <ol className="soluciones">
              {e.soluciones.map((s) => (
                <li key={s.id}>
                  {formulario?.tipo === 'editarSolucion' && formulario.solucion.id === s.id ? (
                    <FormularioSolucion
                      key={`editar-solucion-${s.id}`}
                      titulo="Editar solución"
                      inicial={s.descripcion}
                      onGuardar={guardarSolucion}
                      onCancelar={() => setFormulario(null)}
                    />
                  ) : (
                    <>
                      <p className="descripcion">{s.descripcion}</p>
                      <SoloAdmin><div className="acciones">
                        <button
                          className="boton boton-chico boton-secundario"
                          onClick={() => setFormulario({ tipo: 'editarSolucion', solucion: s })}
                        >
                          Editar
                        </button>
                        <button
                          className="boton boton-chico boton-peligro"
                          onClick={() => borrarSolucion(s)}
                        >
                          Eliminar
                        </button>
                      </div></SoloAdmin>
                    </>
                  )}
                </li>
              ))}
            </ol>

            {formulario?.tipo === 'nuevaSolucion' && formulario.error.id === e.id ? (
              <FormularioSolucion
                key={`nueva-solucion-${e.id}`}
                titulo="Nueva solución"
                onGuardar={guardarSolucion}
                onCancelar={() => setFormulario(null)}
              />
            ) : (
              <SoloAdmin><button
                className="boton boton-chico"
                onClick={() => setFormulario({ tipo: 'nuevaSolucion', error: e })}
              >
                + Solución
              </button></SoloAdmin>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}