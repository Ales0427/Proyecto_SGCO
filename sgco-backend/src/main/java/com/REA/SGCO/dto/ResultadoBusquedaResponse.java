package com.REA.SGCO.dto;

import com.REA.SGCO.entity.ErrorPaso;

// Un error encontrado, con la "ruta" para llegar a él
public record ResultadoBusquedaResponse(
        Long idError,
        String codigo,
        String nombreError,
        Long idPaso,
        String nombrePaso,
        Long idFlujo,
        String nombreFlujo,
        Long idAplicacion,
        String nombreAplicacion) {

    public static ResultadoBusquedaResponse de(ErrorPaso e) {
        var paso = e.getPaso();
        var flujo = paso.getFlujo();
        var app = flujo.getAplicacion();
        return new ResultadoBusquedaResponse(e.getId(), e.getCodigo(), e.getNombre(),
                paso.getId(), paso.getNombre(), flujo.getId(), flujo.getNombre(),
                app.getId(), app.getNombre());
    }
}
