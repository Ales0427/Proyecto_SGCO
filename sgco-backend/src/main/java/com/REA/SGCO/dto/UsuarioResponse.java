package com.REA.SGCO.dto;

import java.time.Instant;

import com.REA.SGCO.entity.Rol;
import com.REA.SGCO.entity.Usuario;

// Nunca incluye la contraseña, ni siquiera el hash
public record UsuarioResponse(
        Long id,
        String nombre,
        String correo,
        Rol rol,
        String usuarioRegistro,
        Instant fechaRegistro,
        String usuarioModificacion,
        Instant fechaModificacion) {

    public static UsuarioResponse de(Usuario u) {
        return new UsuarioResponse(u.getId(), u.getNombre(), u.getCorreo(), u.getRol(),
                u.getUsuarioRegistro(), u.getFechaRegistro(),
                u.getUsuarioModificacion(), u.getFechaModificacion());
    }
}