import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { obtenerAplicacion } from '../api/aplicaciones'
import { mensajeError } from '../api/client'
import { obtenerFlujo } from '../api/flujos'
import { obtenerArbol, obtenerPaso } from '../api/pasos'
import Migas from '../components/Migas'
import SeccionAdjuntos from '../components/SeccionAdjuntos'
import SeccionErrores from '../components/SeccionErrores'
import type { Aplicacion, Flujo, Paso, PasoArbol } from '../types'

export default function PasoDetalle() {
  const idPaso = Number(useParams().id)

  const [paso, setPaso] = useState<Paso | null>(null)
  const [padre, setPadre] = useState<Paso | null>(null)
  const [flujo, setFlujo] = useState<Flujo | null>(null)
  const [aplicacion, setAplicacion] = useState<Aplicacion | null>(null)
  const [subpasos, setSubpasos] = useState<PasoArbol[]>([])
  const [error, setError] = useState<string | null>(null)

  const cargar = useCallback(async () => {
    try {
      const p = await obtenerPaso(idPaso)
      const [f, pad, arbol] = await Promise.all([
        obtenerFlujo(p.idFlujo),
        p.idPadre ? obtenerPaso(p.idPadre) : Promise.resolve(null),
        obtenerArbol(p.idFlujo),
      ])
      const app = await obtenerAplicacion(f.idAplicacion)

      setPaso(p)
      setPadre(pad)
      setFlujo(f)
      setAplicacion(app)
      // Solo un paso general tiene subpasos
      setSubpasos(arbol.find((g) => g.id === p.id)?.hijos ?? [])
      setError(null)
    } catch (e) {
      setError(mensajeError(e))
    }
  }, [idPaso])

  useEffect(() => {
    cargar()
  }, [cargar])

  if (error) {
    return <p className="aviso aviso-error">{error}</p>
  }
  if (!paso || !flujo || !aplicacion) {
    return <p className="aviso">Cargando…</p>
  }

  const migas = [
    { texto: 'Aplicaciones', a: '/aplicaciones' },
    { texto: aplicacion.nombre, a: `/aplicaciones/${aplicacion.id}` },
    { texto: flujo.nombre, a: `/flujos/${flujo.id}` },
    ...(padre ? [{ texto: padre.nombre, a: `/pasos/${padre.id}` }] : []),
    { texto: paso.nombre },
  ]

  return (
    <section>
      <Migas items={migas} />

      <h1>{paso.nombre}</h1>
      <p className="ruta">{padre ? 'Paso específico' : 'Paso general'}</p>
      {paso.descripcion && <p className="descripcion">{paso.descripcion}</p>}

      {subpasos.length > 0 && (
        <div className="seccion">
          <h2>Subpasos</h2>
          <ul className="subpasos">
            {subpasos.map((h) => (
              <li key={h.id}>
                <Link to={`/pasos/${h.id}`} className="titulo-enlace">
                  <span className="insignia-orden">{h.orden}</span>
                  {h.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <SeccionErrores idPaso={idPaso} />
      <SeccionAdjuntos idPaso={idPaso} />
    </section>
  )
}