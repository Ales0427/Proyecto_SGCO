package com.REA.SGCO.dto;


import java.time.Instant;

import com.REA.SGCO.entity.Flujo;

public record FlujoResponse(
        Long id,
        Long idAplicacion,
        String nombre,
        String descripcion,
        Integer orden,
        String usuarioRegistro,
        Instant fechaRegistro,
        String usuarioModificacion,
        Instant fechaModificacion) {

    public static FlujoResponse de(Flujo f) {
        return new FlujoResponse(f.getId(), f.getAplicacion().getId(), f.getNombre(),
                f.getDescripcion(), f.getOrden(),
                f.getUsuarioRegistro(), f.getFechaRegistro(),
                f.getUsuarioModificacion(), f.getFechaModificacion());
    }
}