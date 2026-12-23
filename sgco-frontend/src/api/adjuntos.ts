import { api } from './client'
import type { Adjunto, AdjuntoDetalle } from '../types'

export const listarAdjuntos = (idPaso: number) =>
  api.get<Adjunto[]>(`/pasos/${idPaso}/adjuntos`).then((r) => r.data)

export const obtenerAdjunto = (id: number) =>
  api.get<AdjuntoDetalle>(`/adjuntos/${id}`).then((r) => r.data)

export const subirAdjunto = (idPaso: number, archivo: File) => {
  const formulario = new FormData()
  formulario.append('archivo', archivo)
  return api.post<Adjunto>(`/pasos/${idPaso}/adjuntos`, formulario).then((r) => r.data)
}

export const eliminarAdjunto = (id: number) => api.delete(`/adjuntos/${id}`)