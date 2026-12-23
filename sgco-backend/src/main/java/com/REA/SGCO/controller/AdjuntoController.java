package com.REA.SGCO.controller;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.REA.SGCO.dto.AdjuntoDetalleResponse;
import com.REA.SGCO.dto.AdjuntoResponse;
import com.REA.SGCO.service.AdjuntoService;

@RestController
@RequestMapping("/api")
public class AdjuntoController {

    private final AdjuntoService service;

    public AdjuntoController(AdjuntoService service) {
        this.service = service;
    }

    @GetMapping("/pasos/{idPaso}/adjuntos")
    public List<AdjuntoResponse> listar(@PathVariable Long idPaso) {
        return service.listarPorPaso(idPaso);
    }

    @PostMapping(value = "/pasos/{idPaso}/adjuntos", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public AdjuntoResponse crear(@PathVariable Long idPaso,
                                 @RequestParam("archivo") MultipartFile archivo) {
        return service.crear(idPaso, archivo);
    }

    @GetMapping("/adjuntos/{id}")
    public AdjuntoDetalleResponse obtener(@PathVariable Long id) {
        return service.obtener(id);
    }

    @DeleteMapping("/adjuntos/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }
}

