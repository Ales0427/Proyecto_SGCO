// Auditoría común a todas las respuestas
interface Auditoria {
  usuarioRegistro: string
  fechaRegistro: string
  usuarioModificacion: string | null
  fechaModificacion: string | null
}

export interface Aplicacion extends Auditoria {
  id: number
  nombre: string
  descripcion: string | null
}

export interface Flujo extends Auditoria {
  id: number
  idAplicacion: number
  nombre: string
  descripcion: string | null
  orden: number
}

export interface Paso extends Auditoria {
  id: number
  idFlujo: number
  idPadre: number | null
  nombre: string
  descripcion: string | null
  orden: number
}

export interface PasoArbol {
  id: number
  nombre: string
  descripcion: string | null
  orden: number
  hijos: PasoArbol[]
}

export interface Solucion extends Auditoria {
  id: number
  idError: number
  descripcion: string
}

export interface ErrorPaso extends Auditoria {
  id: number
  idPaso: number
  codigo: string | null
  nombre: string
  descripcion: string | null
  soluciones: Solucion[]
}

export interface Adjunto {
  id: number
  idPaso: number
  nombreArchivo: string
  tipo: 'md' | 'html'
  usuarioRegistro: string
  fechaRegistro: string
}

export interface AdjuntoDetalle extends Adjunto {
  contenido: string
}

export interface ResultadoBusqueda {
  idError: number
  codigo: string | null
  nombreError: string
  idPaso: number
  nombrePaso: string
  idFlujo: number
  nombreFlujo: string
  idAplicacion: number
  nombreAplicacion: string
}

// Lo que se envía al backend
export interface AplicacionRequest {
  nombre: string
  descripcion?: string | null
}

export interface FlujoRequest {
  nombre: string
  descripcion?: string | null
  orden: number
}

export interface PasoRequest {
  nombre: string
  descripcion?: string | null
  orden: number
}

export interface ErrorRequest {
  codigo?: string | null
  nombre: string
  descripcion?: string | null
}

export interface SolucionRequest {
  descripcion: string
}

// ---------- Autenticación y usuarios ----------
export type Rol = 'ADMIN' | 'CONSULTA'

export interface LoginRequest {
  correo: string
  contrasena: string
}

export interface LoginResponse {
  token: string
  tipo: string
  expiraEnMinutos: number
  nombre: string
  correo: string
  rol: Rol
}

export interface CambioContrasenaRequest {
  actual: string
  nueva: string
}

export interface Usuario extends Auditoria {
  id: number
  nombre: string
  correo: string
  rol: Rol
}

export interface UsuarioCrearRequest {
  nombre: string
  correo: string
  contrasena: string
  rol: Rol
}

export interface UsuarioActualizarRequest {
  nombre: string
  correo: string
  contrasena?: string | null
  rol: Rol
}