package com.REA.SGCO.service;

import com.REA.SGCO.dto.AplicacionRequest;
import com.REA.SGCO.dto.AplicacionResponse;
import com.REA.SGCO.entity.Aplicacion;
import com.REA.SGCO.repository.AplicacionRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;


@Service
@Transactional
public class AplicacionService {

    private final AplicacionRepository repository;

    public AplicacionService(AplicacionRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<AplicacionResponse> listar() {
        return repository.findByActivoTrueOrderByNombre().stream()
                .map(AplicacionResponse::de)
                .toList();
    }

    @Transactional(readOnly = true)
    public AplicacionResponse obtener(Long id) {
        return AplicacionResponse.de(buscar(id));
    }

    public AplicacionResponse crear(AplicacionRequest request) {
        if (repository.existsByNombreIgnoreCase(request.nombre().trim())) {
            throw duplicado();
        }
        return guardar(new Aplicacion(), request);
    }

    public AplicacionResponse actualizar(Long id, AplicacionRequest request) {
        Aplicacion aplicacion = buscar(id);
        if (repository.existsByNombreIgnoreCaseAndIdNot(request.nombre().trim(), id)) {
            throw duplicado();
        }
        return guardar(aplicacion, request);
    }

    // Borrado lógico
    public void eliminar(Long id) {
        buscar(id).setActivo(false);
    }

    private AplicacionResponse guardar(Aplicacion aplicacion, AplicacionRequest request) {
        aplicacion.setNombre(request.nombre().trim());
        aplicacion.setDescripcion(request.descripcion());
        return AplicacionResponse.de(repository.saveAndFlush(aplicacion));
    }

    private Aplicacion buscar(Long id) {
        return repository.findByIdAndActivoTrue(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Aplicación no encontrada"));
    }

    private ResponseStatusException duplicado() {
        return new ResponseStatusException(
                HttpStatus.CONFLICT, "Ya existe una aplicación con ese nombre");
    }
}