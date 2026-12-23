package com.REA.SGCO.controller;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.REA.SGCO.dto.PasoArbolResponse;
import com.REA.SGCO.dto.PasoRequest;
import com.REA.SGCO.dto.PasoResponse;
import com.REA.SGCO.service.PasoService;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
public class PasoController {

    private final PasoService service;

    public PasoController(PasoService service) {
        this.service = service;
    }

    @GetMapping("/flujos/{idFlujo}/pasos")
    public List<PasoArbolResponse> arbol(@PathVariable Long idFlujo) {
        return service.arbol(idFlujo);
    }

    @PostMapping("/flujos/{idFlujo}/pasos")
    @ResponseStatus(HttpStatus.CREATED)
    public PasoResponse crearGeneral(@PathVariable Long idFlujo,
                                     @Valid @RequestBody PasoRequest request) {
        return service.crearGeneral(idFlujo, request);
    }

    @PostMapping("/pasos/{idPadre}/hijos")
    @ResponseStatus(HttpStatus.CREATED)
    public PasoResponse crearHijo(@PathVariable Long idPadre,
                                  @Valid @RequestBody PasoRequest request) {
        return service.crearHijo(idPadre, request);
    }

    @GetMapping("/pasos/{id}")
    public PasoResponse obtener(@PathVariable Long id) {
        return service.obtener(id);
    }

    @PutMapping("/pasos/{id}")
    public PasoResponse actualizar(@PathVariable Long id,
                                   @Valid @RequestBody PasoRequest request) {
        return service.actualizar(id, request);
    }

    @DeleteMapping("/pasos/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }
}

