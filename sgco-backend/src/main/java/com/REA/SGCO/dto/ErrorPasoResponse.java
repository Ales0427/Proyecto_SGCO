package com.REA.SGCO.dto;

import java.time.Instant;
import java.util.List;

import com.REA.SGCO.entity.ErrorPaso;

public record ErrorPasoResponse(
        Long id,
        Long idPaso,
        String codigo,
        String nombre,
        String descripcion,
        List<SolucionResponse> soluciones,
        String usuarioRegistro,
        Instant fechaRegistro,
        String usuarioModificacion,
        Instant fechaModificacion) {

    public static ErrorPasoResponse de(ErrorPaso e, List<SolucionResponse> soluciones) {
        return new ErrorPasoResponse(e.getId(), e.getPaso().getId(), e.getCodigo(),
                e.getNombre(), e.getDescripcion(), soluciones,
                e.getUsuarioRegistro(), e.getFechaRegistro(),
                e.getUsuarioModificacion(), e.getFechaModificacion());
    }
}
