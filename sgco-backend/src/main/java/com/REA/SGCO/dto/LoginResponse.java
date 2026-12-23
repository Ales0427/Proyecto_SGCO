package com.REA.SGCO.dto;

import com.REA.SGCO.entity.Rol;

public record LoginResponse(
        String token,
        String tipo,
        long expiraEnMinutos,
        String nombre,
        String correo,
        Rol rol) {
}