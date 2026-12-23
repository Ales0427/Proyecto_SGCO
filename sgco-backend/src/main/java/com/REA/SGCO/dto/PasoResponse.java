package com.REA.SGCO.dto;

import java.time.Instant;

import com.REA.SGCO.entity.Paso;

public record PasoResponse(
        Long id,
        Long idFlujo,
        Long idPadre,
        String nombre,
        String descripcion,
        Integer orden,
        String usuarioRegistro,
        Instant fechaRegistro,
        String usuarioModificacion,
        Instant fechaModificacion) {

    public static PasoResponse de(Paso p) {
        return new PasoResponse(p.getId(), p.getFlujo().getId(),
                p.getPadre() == null ? null : p.getPadre().getId(),
                p.getNombre(), p.getDescripcion(), p.getOrden(),
                p.getUsuarioRegistro(), p.getFechaRegistro(),
                p.getUsuarioModificacion(), p.getFechaModificacion());
    }
}
