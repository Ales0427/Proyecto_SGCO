import { api } from './client'
import type { Usuario, UsuarioActualizarRequest, UsuarioCrearRequest } from '../types'

export const listarUsuarios = () => api.get<Usuario[]>('/usuarios').then((r) => r.data)

export const obtenerUsuario = (id: number) =>
  api.get<Usuario>(`/usuarios/${id}`).then((r) => r.data)

export const crearUsuario = (datos: UsuarioCrearRequest) =>
  api.post<Usuario>('/usuarios', datos).then((r) => r.data)

export const actualizarUsuario = (id: number, datos: UsuarioActualizarRequest) =>
  api.put<Usuario>(`/usuarios/${id}`, datos).then((r) => r.data)

export const eliminarUsuario = (id: number) => api.delete(`/usuarios/${id}`)