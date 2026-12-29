import { api } from './client'
import type { CambioContrasenaRequest, LoginRequest, LoginResponse } from '../types'



export const iniciarSesion = (datos: LoginRequest) =>
  api.post<LoginResponse>('/auth/login', datos).then((r) => r.data)

export const cambiarContrasena = (datos: CambioContrasenaRequest) =>
  api.put('/auth/contrasena', datos)