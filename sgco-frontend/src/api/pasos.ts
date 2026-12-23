import { api } from './client'
import type { Paso, PasoArbol, PasoRequest } from '../types'

export const obtenerArbol = (idFlujo: number) =>
  api.get<PasoArbol[]>(`/flujos/${idFlujo}/pasos`).then((r) => r.data)

export const obtenerPaso = (id: number) =>
  api.get<Paso>(`/pasos/${id}`).then((r) => r.data)

export const crearPasoGeneral = (idFlujo: number, datos: PasoRequest) =>
  api.post<Paso>(`/flujos/${idFlujo}/pasos`, datos).then((r) => r.data)

export const crearPasoHijo = (idPadre: number, datos: PasoRequest) =>
  api.post<Paso>(`/pasos/${idPadre}/hijos`, datos).then((r) => r.data)

export const actualizarPaso = (id: number, datos: PasoRequest) =>
  api.put<Paso>(`/pasos/${id}`, datos).then((r) => r.data)

export const eliminarPaso = (id: number) => api.delete(`/pasos/${id}`)