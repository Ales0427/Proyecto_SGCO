package com.REA.SGCO.controller;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

import org.springframework.http.HttpStatus;
import com.REA.SGCO.dto.SolucionRequest;
import com.REA.SGCO.dto.SolucionResponse;
import com.REA.SGCO.service.SolucionService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
public class SolucionController {

    private final SolucionService service;

    public SolucionController(SolucionService service) {
        this.service = service;
    }

    @PostMapping("/errores/{idError}/soluciones")
    @ResponseStatus(HttpStatus.CREATED)
    public SolucionResponse crear(@PathVariable Long idError,
                                  @Valid @RequestBody SolucionRequest request) {
        return service.crear(idError, request);
    }

    @PutMapping("/soluciones/{id}")
    public SolucionResponse actualizar(@PathVariable Long id,
                                       @Valid @RequestBody SolucionRequest request) {
        return service.actualizar(id, request);
    }

    @DeleteMapping("/soluciones/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }

@GetMapping("/errores/{idError}/soluciones")
public List<SolucionResponse> listar(@PathVariable Long idError) {
    return service.listarPorError(idError);
}

@GetMapping("/soluciones/{id}")
public SolucionResponse obtener(@PathVariable Long id) {
    return service.obtener(id);
}


}
