import SoloAdmin from '../components/SoloAdmin'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  actualizarAplicacion,
  crearAplicacion,
  eliminarAplicacion,
  listarAplicaciones,
} from '../api/aplicaciones'
import { mensajeError } from '../api/client'
import FormularioEntidad from '../components/FormularioEntidad'
import type { DatosEntidad } from '../components/FormularioEntidad'
import type { Aplicacion } from '../types'

export default function Aplicaciones() {
  const [aplicaciones, setAplicaciones] = useState<Aplicacion[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [creando, setCreando] = useState(false)
  const [editando, setEditando] = useState<Aplicacion | null>(null)

  const cargar = useCallback(async () => {
    try {
      setAplicaciones(await listarAplicaciones())
      setError(null)
    } catch (e) {
      setError(mensajeError(e))
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    cargar()
  }, [cargar])

  async function crear(datos: DatosEntidad) {
    await crearAplicacion({ nombre: datos.nombre, descripcion: datos.descripcion || null })
    setCreando(false)
    await cargar()
  }

  async function editar(datos: DatosEntidad) {
    if (!editando) return
    await actualizarAplicacion(editando.id, {
      nombre: datos.nombre,
      descripcion: datos.descripcion || null,
    })
    setEditando(null)
    await cargar()
  }

  async function eliminar(aplicacion: Aplicacion) {
    if (!window.confirm(`¿Eliminar la aplicación "${aplicacion.nombre}"?`)) return
    try {
      await eliminarAplicacion(aplicacion.id)
      await cargar()
    } catch (e) {
      setError(mensajeError(e))
    }
  }

  return (
    <section>
      <div className="barra-titulo">
        <h1>Aplicaciones</h1>
        <SoloAdmin>{!creando && !editando && (
          <button className="boton" onClick={() => setCreando(true)}>
            + Nueva aplicación
          </button>
        )}</SoloAdmin>
      </div>

      {error && <p className="aviso aviso-error">{error}</p>}

      {creando && (
        <FormularioEntidad
          titulo="Nueva aplicación"
          onGuardar={crear}
          onCancelar={() => setCreando(false)}
        />
      )}

      {editando && (
        <FormularioEntidad
          key={editando.id}
          titulo="Editar aplicación"
          inicial={{ nombre: editando.nombre, descripcion: editando.descripcion ?? '' }}
          onGuardar={editar}
          onCancelar={() => setEditando(null)}
        />
      )}

      {cargando && <p className="aviso">Cargando…</p>}
      {!cargando && !error && aplicaciones.length === 0 && (
        <p className="aviso">Todavía no hay aplicaciones. Crea la primera.</p>
      )}

      <ul className="lista-resultados">
        {aplicaciones.map((a) => (
          <li key={a.id} className="tarjeta">
            <Link to={`/aplicaciones/${a.id}`} className="titulo-enlace">
              {a.nombre}
            </Link>
            {a.descripcion && <p className="descripcion">{a.descripcion}</p>}
            <div className="acciones">
              <Link to={`/aplicaciones/${a.id}`} className="boton boton-chico">
                Ver flujos
              </Link>
              <SoloAdmin><button className="boton boton-chico boton-secundario" onClick={() => setEditando(a)}>
                Editar
              </button>
              <button className="boton boton-chico boton-peligro" onClick={() => eliminar(a)}>
                Eliminar
              </button></SoloAdmin>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}