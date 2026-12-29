import SoloAdmin from '../components/SoloAdmin'
import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { obtenerAplicacion } from '../api/aplicaciones'
import { mensajeError } from '../api/client'
import { obtenerFlujo } from '../api/flujos'
import {
  actualizarPaso,
  crearPasoGeneral,
  crearPasoHijo,
  eliminarPaso,
  obtenerArbol,
} from '../api/pasos'
import FormularioEntidad from '../components/FormularioEntidad'
import type { DatosEntidad } from '../components/FormularioEntidad'
import Migas from '../components/Migas'
import type { Aplicacion, Flujo, PasoArbol } from '../types'
import { siguienteOrden } from '../utils/orden'

// Qué formulario está abierto, si hay alguno
type FormularioPaso =
  | { tipo: 'general' }
  | { tipo: 'hijo'; padre: PasoArbol }
  | { tipo: 'editar'; paso: PasoArbol }
  | null

export default function FlujoDetalle() {
  const idFlujo = Number(useParams().id)

  const [flujo, setFlujo] = useState<Flujo | null>(null)
  const [aplicacion, setAplicacion] = useState<Aplicacion | null>(null)
  const [arbol, setArbol] = useState<PasoArbol[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [formulario, setFormulario] = useState<FormularioPaso>(null)

  const cargar = useCallback(async () => {
    try {
      const f = await obtenerFlujo(idFlujo)
      const [app, pasos] = await Promise.all([
        obtenerAplicacion(f.idAplicacion),
        obtenerArbol(idFlujo),
      ])
      setFlujo(f)
      setAplicacion(app)
      setArbol(pasos)
      setError(null)
    } catch (e) {
      setError(mensajeError(e))
    } finally {
      setCargando(false)
    }
  }, [idFlujo])

  useEffect(() => {
    cargar()
  }, [cargar])

  async function guardar(datos: DatosEntidad) {
    if (!formulario) return
    const cuerpo = {
      nombre: datos.nombre,
      descripcion: datos.descripcion || null,
      orden: datos.orden,
    }
    if (formulario.tipo === 'general') {
      await crearPasoGeneral(idFlujo, cuerpo)
    } else if (formulario.tipo === 'hijo') {
      await crearPasoHijo(formulario.padre.id, cuerpo)
    } else {
      await actualizarPaso(formulario.paso.id, cuerpo)
    }
    setFormulario(null)
    await cargar()
  }

  async function eliminar(paso: PasoArbol) {
    const aviso =
      paso.hijos.length > 0
        ? `¿Eliminar "${paso.nombre}" y sus ${paso.hijos.length} subpasos?`
        : `¿Eliminar "${paso.nombre}"?`
    if (!window.confirm(aviso)) return
    try {
      await eliminarPaso(paso.id)
      await cargar()
    } catch (e) {
      setError(mensajeError(e))
    }
  }

  // Título y valores iniciales según el formulario abierto
  function configuracionFormulario() {
    if (!formulario) return null
    if (formulario.tipo === 'general') {
      return { titulo: 'Nuevo paso general', inicial: { orden: siguienteOrden(arbol) }, clave: 'general' }
    }
    if (formulario.tipo === 'hijo') {
      return {
        titulo: `Nuevo subpaso de "${formulario.padre.nombre}"`,
        inicial: { orden: siguienteOrden(formulario.padre.hijos) },
        clave: `hijo-${formulario.padre.id}`,
      }
    }
    return {
      titulo: 'Editar paso',
      inicial: {
        nombre: formulario.paso.nombre,
        descripcion: formulario.paso.descripcion ?? '',
        orden: formulario.paso.orden,
      },
      clave: `editar-${formulario.paso.id}`,
    }
  }

  const config = configuracionFormulario()

  return (
    <section>
      <Migas
        items={[
          { texto: 'Aplicaciones', a: '/aplicaciones' },
          {
            texto: aplicacion?.nombre ?? '…',
            a: aplicacion ? `/aplicaciones/${aplicacion.id}` : undefined,
          },
          { texto: flujo?.nombre ?? '…' },
        ]}
      />

      <div className="barra-titulo">
        <h1>{flujo?.nombre ?? 'Flujo'}</h1>
        <SoloAdmin>{!formulario && flujo && (
          <button className="boton" onClick={() => setFormulario({ tipo: 'general' })}>
            + Paso general
          </button>
        )}</SoloAdmin>
      </div>

      {flujo?.descripcion && <p className="descripcion">{flujo.descripcion}</p>}
      {error && <p className="aviso aviso-error">{error}</p>}

      {config && (
        <FormularioEntidad
          key={config.clave}
          titulo={config.titulo}
          conOrden
          inicial={config.inicial}
          onGuardar={guardar}
          onCancelar={() => setFormulario(null)}
        />
      )}

      {cargando && <p className="aviso">Cargando…</p>}
      {!cargando && !error && arbol.length === 0 && (
        <p className="aviso">Este flujo todavía no tiene pasos.</p>
      )}

      <ul className="arbol">
        {arbol.map((paso) => (
          <li key={paso.id} className="paso-general">
            <div className="fila-paso">
              <Link to={`/pasos/${paso.id}`} className="titulo-enlace">
                <span className="insignia-orden">{paso.orden}</span>
                {paso.nombre}
              </Link>
              <SoloAdmin><span className="acciones">
                <button
                  className="boton boton-chico"
                  onClick={() => setFormulario({ tipo: 'hijo', padre: paso })}
                >
                  + Subpaso
                </button>
                <button
                  className="boton boton-chico boton-secundario"
                  onClick={() => setFormulario({ tipo: 'editar', paso })}
                >
                  Editar
                </button>
                <button className="boton boton-chico boton-peligro" onClick={() => eliminar(paso)}>
                  Eliminar
                </button>
              </span></SoloAdmin>
            </div>
            {paso.descripcion && <p className="descripcion">{paso.descripcion}</p>}

            {paso.hijos.length > 0 && (
              <ul className="subpasos">
                {paso.hijos.map((hijo) => (
                  <li key={hijo.id} className="fila-paso">
                    <Link to={`/pasos/${hijo.id}`} className="titulo-enlace">
                      <span className="insignia-orden">{hijo.orden}</span>
                      {hijo.nombre}
                    </Link>
                    <SoloAdmin><span className="acciones">
                      <button
                        className="boton boton-chico boton-secundario"
                        onClick={() => setFormulario({ tipo: 'editar', paso: hijo })}
                      >
                        Editar
                      </button>
                      <button
                        className="boton boton-chico boton-peligro"
                        onClick={() => eliminar(hijo)}
                      >
                        Eliminar
                      </button>
                    </span></SoloAdmin>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}