import { api } from './client'
import type { Flujo, FlujoRequest } from '../types'

export const listarFlujos = (idAplicacion: number) =>
  api.get<Flujo[]>(`/aplicaciones/${idAplicacion}/flujos`).then((r) => r.data)

export const obtenerFlujo = (id: number) =>
  api.get<Flujo>(`/flujos/${id}`).then((r) => r.data)

export const crearFlujo = (idAplicacion: number, datos: FlujoRequest) =>
  api.post<Flujo>(`/aplicaciones/${idAplicacion}/flujos`, datos).then((r) => r.data)

export const actualizarFlujo = (id: number, datos: FlujoRequest) =>
  api.put<Flujo>(`/flujos/${id}`, datos).then((r) => r.data)

export const eliminarFlujo = (id: number) => api.delete(`/flujos/${id}`)