import SoloAdmin from '../components/SoloAdmin'
import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { obtenerAplicacion } from '../api/aplicaciones'
import { mensajeError } from '../api/client'
import { actualizarFlujo, crearFlujo, eliminarFlujo, listarFlujos } from '../api/flujos'
import FormularioEntidad from '../components/FormularioEntidad'
import type { DatosEntidad } from '../components/FormularioEntidad'
import Migas from '../components/Migas'
import type { Aplicacion, Flujo } from '../types'
import { siguienteOrden } from '../utils/orden'

export default function AplicacionDetalle() {
  const idAplicacion = Number(useParams().id)

  const [aplicacion, setAplicacion] = useState<Aplicacion | null>(null)
  const [flujos, setFlujos] = useState<Flujo[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [creando, setCreando] = useState(false)
  const [editando, setEditando] = useState<Flujo | null>(null)

  const cargar = useCallback(async () => {
    try {
      const [app, lista] = await Promise.all([
        obtenerAplicacion(idAplicacion),
        listarFlujos(idAplicacion),
      ])
      setAplicacion(app)
      setFlujos(lista)
      setError(null)
    } catch (e) {
      setError(mensajeError(e))
    } finally {
      setCargando(false)
    }
  }, [idAplicacion])

  useEffect(() => {
    cargar()
  }, [cargar])

  async function crear(datos: DatosEntidad) {
    await crearFlujo(idAplicacion, {
      nombre: datos.nombre,
      descripcion: datos.descripcion || null,
      orden: datos.orden,
    })
    setCreando(false)
    await cargar()
  }

  async function editar(datos: DatosEntidad) {
    if (!editando) return
    await actualizarFlujo(editando.id, {
      nombre: datos.nombre,
      descripcion: datos.descripcion || null,
      orden: datos.orden,
    })
    setEditando(null)
    await cargar()
  }

  async function eliminar(flujo: Flujo) {
    if (!window.confirm(`¿Eliminar el flujo "${flujo.nombre}"?`)) return
    try {
      await eliminarFlujo(flujo.id)
      await cargar()
    } catch (e) {
      setError(mensajeError(e))
    }
  }

  return (
    <section>
      <Migas
        items={[
          { texto: 'Aplicaciones', a: '/aplicaciones' },
          { texto: aplicacion?.nombre ?? '…' },
        ]}
      />

      <div className="barra-titulo">
        <h1>{aplicacion?.nombre ?? 'Aplicación'}</h1>
        <SoloAdmin>{!creando && !editando && aplicacion && (
          <button className="boton" onClick={() => setCreando(true)}>
            + Nuevo flujo
          </button>
        )}</SoloAdmin>
      </div>

      {aplicacion?.descripcion && <p className="descripcion">{aplicacion.descripcion}</p>}
      {error && <p className="aviso aviso-error">{error}</p>}

      {creando && (
        <FormularioEntidad
          titulo="Nuevo flujo"
          conOrden
          inicial={{ orden: siguienteOrden(flujos) }}
          onGuardar={crear}
          onCancelar={() => setCreando(false)}
        />
      )}

      {editando && (
        <FormularioEntidad
          key={editando.id}
          titulo="Editar flujo"
          conOrden
          inicial={{
            nombre: editando.nombre,
            descripcion: editando.descripcion ?? '',
            orden: editando.orden,
          }}
          onGuardar={editar}
          onCancelar={() => setEditando(null)}
        />
      )}

      {cargando && <p className="aviso">Cargando…</p>}
      {!cargando && !error && flujos.length === 0 && (
        <p className="aviso">Esta aplicación todavía no tiene flujos.</p>
      )}

      <ul className="lista-resultados">
        {flujos.map((f) => (
          <li key={f.id} className="tarjeta">
            <Link to={`/flujos/${f.id}`} className="titulo-enlace">
              <span className="insignia-orden">{f.orden}</span>
              {f.nombre}
            </Link>
            {f.descripcion && <p className="descripcion">{f.descripcion}</p>}
            <div className="acciones">
              <Link to={`/flujos/${f.id}`} className="boton boton-chico">
                Ver pasos
              </Link>
              <SoloAdmin><button className="boton boton-chico boton-secundario" onClick={() => setEditando(f)}>
                Editar
              </button>
              <button className="boton boton-chico boton-peligro" onClick={() => eliminar(f)}>
                Eliminar
              </button></SoloAdmin>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}