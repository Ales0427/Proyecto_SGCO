import { api } from './client'
import type { Aplicacion, AplicacionRequest } from '../types'

export const listarAplicaciones = () =>
  api.get<Aplicacion[]>('/aplicaciones').then((r) => r.data)

export const obtenerAplicacion = (id: number) =>
  api.get<Aplicacion>(`/aplicaciones/${id}`).then((r) => r.data)

export const crearAplicacion = (datos: AplicacionRequest) =>
  api.post<Aplicacion>('/aplicaciones', datos).then((r) => r.data)

export const actualizarAplicacion = (id: number, datos: AplicacionRequest) =>
  api.put<Aplicacion>(`/aplicaciones/${id}`, datos).then((r) => r.data)

export const eliminarAplicacion = (id: number) => api.delete(`/aplicaciones/${id}`)