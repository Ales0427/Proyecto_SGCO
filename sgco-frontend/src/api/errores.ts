import { api } from './client'
import type { ErrorPaso, ErrorRequest, Solucion, SolucionRequest } from '../types'

export const listarErrores = (idPaso: number) =>
  api.get<ErrorPaso[]>(`/pasos/${idPaso}/errores`).then((r) => r.data)

export const obtenerError = (id: number) =>
  api.get<ErrorPaso>(`/errores/${id}`).then((r) => r.data)

export const crearError = (idPaso: number, datos: ErrorRequest) =>
  api.post<ErrorPaso>(`/pasos/${idPaso}/errores`, datos).then((r) => r.data)

export const actualizarError = (id: number, datos: ErrorRequest) =>
  api.put<ErrorPaso>(`/errores/${id}`, datos).then((r) => r.data)

export const eliminarError = (id: number) => api.delete(`/errores/${id}`)

// Soluciones
export const crearSolucion = (idError: number, datos: SolucionRequest) =>
  api.post<Solucion>(`/errores/${idError}/soluciones`, datos).then((r) => r.data)

export const actualizarSolucion = (id: number, datos: SolucionRequest) =>
  api.put<Solucion>(`/soluciones/${id}`, datos).then((r) => r.data)

export const eliminarSolucion = (id: number) => api.delete(`/soluciones/${id}`)
