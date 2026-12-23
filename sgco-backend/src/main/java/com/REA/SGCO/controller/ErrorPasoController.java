package com.REA.SGCO.controller;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.REA.SGCO.dto.ErrorPasoRequest;
import com.REA.SGCO.dto.ErrorPasoResponse;
import com.REA.SGCO.service.ErrorPasoService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
public class ErrorPasoController {

    private final ErrorPasoService service;

    public ErrorPasoController(ErrorPasoService service) {
        this.service = service;
    }

    @GetMapping("/pasos/{idPaso}/errores")
    public List<ErrorPasoResponse> listar(@PathVariable Long idPaso) {
        return service.listarPorPaso(idPaso);
    }

    @PostMapping("/pasos/{idPaso}/errores")
    @ResponseStatus(HttpStatus.CREATED)
    public ErrorPasoResponse crear(@PathVariable Long idPaso,
                                   @Valid @RequestBody ErrorPasoRequest request) {
        return service.crear(idPaso, request);
    }

    @GetMapping("/errores/{id}")
    public ErrorPasoResponse obtener(@PathVariable Long id) {
        return service.obtener(id);
    }

    @PutMapping("/errores/{id}")
    public ErrorPasoResponse actualizar(@PathVariable Long id,
                                        @Valid @RequestBody ErrorPasoRequest request) {
        return service.actualizar(id, request);
    }

    @DeleteMapping("/errores/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }
}
