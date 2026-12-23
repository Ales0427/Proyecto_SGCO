package com.REA.SGCO.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.REA.SGCO.dto.FlujoRequest;
import com.REA.SGCO.dto.FlujoResponse;
import com.REA.SGCO.service.FlujoService;

import jakarta.validation.Valid;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;




@RestController
@RequestMapping("/api")
public class FlujoController {
    
private final FlujoService service;


public FlujoController(FlujoService service){
    this.service = service;
}


@GetMapping("/aplicaciones/{idAplicacion}/flujos")
public List<FlujoResponse> listar(@PathVariable Long idAplicacion) {
    return service.listarPorAplicacion(idAplicacion);
}

 @PostMapping("/aplicaciones/{idAplicacion}/flujos")
    @ResponseStatus(HttpStatus.CREATED)
    public FlujoResponse crear(@PathVariable Long idAplicacion,
                               @Valid @RequestBody FlujoRequest request) {
        return service.crear(idAplicacion, request);
    }



    @GetMapping("/flujos/{id}")
    public FlujoResponse obtener(@PathVariable Long id) {
        return service.obtener(id);
    }
    

@PutMapping("/flujos/{id}")
public FlujoResponse actualizar(@PathVariable Long id, 
    @Valid @RequestBody FlujoRequest request){
    
    return service.actualizar(id, request);
}

    @DeleteMapping("/flujos/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }


}
