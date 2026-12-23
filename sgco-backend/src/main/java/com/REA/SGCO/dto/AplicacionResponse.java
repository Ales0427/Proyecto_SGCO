package com.REA.SGCO.dto;

import java.time.Instant;

import com.REA.SGCO.entity.Aplicacion;

public record AplicacionResponse(
        Long id,
        String nombre,
        String descripcion,
        String usuarioRegistro,
        Instant fechaRegistro,
        String usuarioModificacion,
        Instant fechaModificacion) {

    public static AplicacionResponse de(Aplicacion a) {
        return new AplicacionResponse(a.getId(), a.getNombre(), a.getDescripcion(),
                a.getUsuarioRegistro(), a.getFechaRegistro(),
                a.getUsuarioModificacion(), a.getFechaModificacion());
    }
}