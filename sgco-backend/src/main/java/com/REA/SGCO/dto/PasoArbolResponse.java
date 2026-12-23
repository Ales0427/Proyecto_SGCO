package com.REA.SGCO.dto;

import java.util.List;

import com.REA.SGCO.entity.Paso;

public record PasoArbolResponse(
        Long id,
        String nombre,
        String descripcion,
        Integer orden,
        List<PasoArbolResponse> hijos) {

    public static PasoArbolResponse de(Paso p, List<PasoArbolResponse> hijos) {
        return new PasoArbolResponse(p.getId(), p.getNombre(), p.getDescripcion(),
                p.getOrden(), hijos);
    }

    public static PasoArbolResponse hoja(Paso p) {
        return de(p, List.of());
    }
}