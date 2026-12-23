import { api } from './client'
import type { ResultadoBusqueda } from '../types'

export const buscarErrores = (texto: string) =>
  api
    .get<ResultadoBusqueda[]>('/busqueda/errores', { params: { q: texto } })
    .then((r) => r.data)
