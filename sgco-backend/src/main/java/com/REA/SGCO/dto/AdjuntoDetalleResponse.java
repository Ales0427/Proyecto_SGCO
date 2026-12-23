package com.REA.SGCO.dto;

import java.time.Instant;

import com.REA.SGCO.entity.Adjunto;

public record AdjuntoDetalleResponse(
        Long id,
        Long idPaso,
        String nombreArchivo,
        String tipo,
        String contenido,
        String usuarioRegistro,
        Instant fechaRegistro) {

    public static AdjuntoDetalleResponse de(Adjunto a) {
        return new AdjuntoDetalleResponse(a.getId(), a.getPaso().getId(), a.getNombreArchivo(),
                a.getTipo(), a.getContenido(), a.getUsuarioRegistro(), a.getFechaRegistro());
    }
}
