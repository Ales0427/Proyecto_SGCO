package com.REA.SGCO.dto;

import java.time.Instant;

import com.REA.SGCO.entity.Adjunto;

public record AdjuntoResponse(
        Long id,
        Long idPaso,
        String nombreArchivo,
        String tipo,
        String usuarioRegistro,
        Instant fechaRegistro) {

    public static AdjuntoResponse de(Adjunto a) {
        return new AdjuntoResponse(a.getId(), a.getPaso().getId(), a.getNombreArchivo(),
                a.getTipo(), a.getUsuarioRegistro(), a.getFechaRegistro());
    }
}
