package com.REA.SGCO.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.REA.SGCO.dto.ResultadoBusquedaResponse;
import com.REA.SGCO.service.BusquedaService;

@RestController
@RequestMapping("/api/busqueda")
public class BusquedaController {

    private final BusquedaService service;

    public BusquedaController(BusquedaService service) {
        this.service = service;
    }

    @GetMapping("/errores")
    public List<ResultadoBusquedaResponse> buscarErrores(@RequestParam("q") String texto) {
        return service.buscarErrores(texto);
    }
}
