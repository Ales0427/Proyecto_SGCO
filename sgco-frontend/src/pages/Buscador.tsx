import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { buscarErrores } from '../api/busqueda'
import { mensajeError } from '../api/client'
import type { ResultadoBusqueda } from '../types'

const MINIMO_CARACTERES = 2
const ESPERA_MS = 400

export default function Buscador() {
  const [texto, setTexto] = useState('')
  const [resultados, setResultados] = useState<ResultadoBusqueda[]>([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const consulta = texto.trim()

    if (consulta.length < MINIMO_CARACTERES) {
      setResultados([])
      setError(null)
      return
    }

    // Espera a que el usuario deje de escribir antes de llamar a la API
    let cancelado = false
    const temporizador = setTimeout(async () => {
      setCargando(true)
      setError(null)
      try {
        const datos = await buscarErrores(consulta)
        if (!cancelado) setResultados(datos)
      } catch (e) {
        if (!cancelado) setError(mensajeError(e))
      } finally {
        if (!cancelado) setCargando(false)
      }
    }, ESPERA_MS)

    // Si el texto cambia, se descarta la búsqueda anterior
    return () => {
      cancelado = true
      clearTimeout(temporizador)
    }
  }, [texto])

  const hayBusqueda = texto.trim().length >= MINIMO_CARACTERES

  return (
    <section>
      <h1>Buscar errores</h1>
      <input
        className="campo-busqueda"
        type="search"
        placeholder="Nombre, código o texto de la solución…"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        autoFocus
      />

      {cargando && <p className="aviso">Buscando…</p>}
      {error && <p className="aviso aviso-error">{error}</p>}
      {!cargando && !error && hayBusqueda && resultados.length === 0 && (
        <p className="aviso">No se encontraron errores.</p>
      )}

      <ul className="lista-resultados">
        {resultados.map((r) => (
          <li key={r.idError}>
            <Link to={`/pasos/${r.idPaso}`} className="tarjeta">
              <p className="ruta">
                {r.nombreAplicacion} › {r.nombreFlujo} › {r.nombrePaso}
              </p>
              <p className="titulo">
                {r.codigo && <span className="etiqueta">{r.codigo}</span>}
                {r.nombreError}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}