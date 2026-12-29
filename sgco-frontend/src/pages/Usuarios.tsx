import { useCallback, useEffect, useState } from 'react'
import { mensajeError } from '../api/client'
import {
  actualizarUsuario,
  crearUsuario,
  eliminarUsuario,
  listarUsuarios,
} from '../api/usuario'
import { useAuth } from '../auth/useAuth'
import FormularioUsuario from '../components/FormularioUsuario'
import type { DatosUsuario } from '../components/FormularioUsuario'
import type { Usuario } from '../types'
import { formatearFecha } from '../utils/fecha'

export default function Usuarios() {
  const { sesion } = useAuth()

  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [creando, setCreando] = useState(false)
  const [editando, setEditando] = useState<Usuario | null>(null)

  const cargar = useCallback(async () => {
    try {
      setUsuarios(await listarUsuarios())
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

  async function crear(datos: DatosUsuario) {
    await crearUsuario({
      nombre: datos.nombre,
      correo: datos.correo,
      contrasena: datos.contrasena,
      rol: datos.rol,
    })
    setCreando(false)
    await cargar()
  }

  async function editar(datos: DatosUsuario) {
    if (!editando) return
    await actualizarUsuario(editando.id, {
      nombre: datos.nombre,
      correo: datos.correo,
      contrasena: datos.contrasena || null, // vacía = conservar la actual
      rol: datos.rol,
    })
    setEditando(null)
    await cargar()
  }

  async function eliminar(usuario: Usuario) {
    if (!window.confirm(`¿Eliminar al usuario "${usuario.nombre}"?`)) return
    try {
      await eliminarUsuario(usuario.id)
      await cargar()
    } catch (e) {
      setError(mensajeError(e))
    }
  }

  const esMiUsuario = (u: Usuario) => u.correo.toLowerCase() === sesion?.correo.toLowerCase()
const nombrePorCorreo = new Map(usuarios.map((u) => [u.correo.toLowerCase(), u.nombre]))
const nombreDe = (correo: string | null) =>
  correo ? (nombrePorCorreo.get(correo.toLowerCase()) ?? correo) : ''


  return (
    <section>
      <div className="barra-titulo">
        <h1>Usuarios</h1>
        {!creando && !editando && (
          <button className="boton" onClick={() => setCreando(true)}>
            + Nuevo usuario
          </button>
        )}
      </div>

      {error && <p className="aviso aviso-error">{error}</p>}

      {creando && (
        <FormularioUsuario
          titulo="Nuevo usuario"
          esNuevo
          onGuardar={crear}
          onCancelar={() => setCreando(false)}
        />
      )}

      {editando && (
        <FormularioUsuario
          key={editando.id}
          titulo="Editar usuario"
          esNuevo={false}
          inicial={{ nombre: editando.nombre, correo: editando.correo, rol: editando.rol }}
          onGuardar={editar}
          onCancelar={() => setEditando(null)}
        />
      )}

      {cargando && <p className="aviso">Cargando…</p>}

      <ul className="lista-resultados">
        {usuarios.map((u) => (
          <li key={u.id} className="tarjeta">
            <p className="titulo">
              <span className="etiqueta">{u.rol}</span>
              {u.nombre}
              {esMiUsuario(u) && ' (tú)'}
              
            </p>
            <p className="descripcion">{u.correo}</p>
            <p className="ruta">
             Creado por {nombreDe(u.usuarioRegistro)} el {formatearFecha(u.fechaRegistro)}
{u.usuarioModificacion &&
  ` · Editado por ${nombreDe(u.usuarioModificacion)} el ${formatearFecha(u.fechaModificacion)}`}
            </p>
            <div className="acciones">
              <button
                className="boton boton-chico boton-secundario"
                onClick={() => setEditando(u)}
              >
                Editar
              </button>
              {!esMiUsuario(u) && (
                <button className="boton boton-chico boton-peligro" onClick={() => eliminar(u)}>
                  Eliminar
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}