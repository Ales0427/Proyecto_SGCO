package com.REA.SGCO.dto;

import java.time.Instant;

import com.REA.SGCO.entity.Solucion;

public record SolucionResponse(
        Long id,
        Long idError,
        String descripcion,
        String usuarioRegistro,
        Instant fechaRegistro,
        String usuarioModificacion,
        Instant fechaModificacion) {

    public static SolucionResponse de(Solucion s) {
        return new SolucionResponse(s.getId(), s.getError().getId(), s.getDescripcion(),
                s.getUsuarioRegistro(), s.getFechaRegistro(),
                s.getUsuarioModificacion(), s.getFechaModificacion());
    }
}