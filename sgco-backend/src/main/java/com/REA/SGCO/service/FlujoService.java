package com.REA.SGCO.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.REA.SGCO.dto.FlujoRequest;
import com.REA.SGCO.dto.FlujoResponse;
import com.REA.SGCO.entity.Aplicacion;
import com.REA.SGCO.entity.Flujo;
import com.REA.SGCO.repository.AplicacionRepository;
import com.REA.SGCO.repository.FlujoRepository;

 


@Service
@Transactional
public class FlujoService {

    private final FlujoRepository repository;
    private final AplicacionRepository aplicacionRepository;

    public FlujoService(FlujoRepository repository, AplicacionRepository aplicacionRepository) {
        this.repository = repository;
        this.aplicacionRepository = aplicacionRepository;
    }

    @Transactional(readOnly = true)
    public List<FlujoResponse> listarPorAplicacion(Long idAplicacion) {
        buscarAplicacion(idAplicacion);
        return repository.findByAplicacionIdAndActivoTrueOrderByOrden(idAplicacion).stream()
                .map(FlujoResponse::de)
                .toList();
    }

    @Transactional(readOnly = true)
    public FlujoResponse obtener(Long id) {
        return FlujoResponse.de(buscar(id));
    }

    public FlujoResponse crear(Long idAplicacion, FlujoRequest request) {
        Aplicacion aplicacion = buscarAplicacion(idAplicacion);
        if (repository.existsByAplicacionIdAndOrdenAndActivoTrue(idAplicacion, request.orden())) {
            throw ordenDuplicado();
        }
        Flujo flujo = new Flujo();
        flujo.setAplicacion(aplicacion);
        return guardar(flujo, request);
    }

    public FlujoResponse actualizar(Long id, FlujoRequest request) {
        Flujo flujo = buscar(id);
        Long idAplicacion = flujo.getAplicacion().getId();
        if (repository.existsByAplicacionIdAndOrdenAndActivoTrueAndIdNot(
                idAplicacion, request.orden(), id)) {
            throw ordenDuplicado();
        }
        return guardar(flujo, request);
    }

    // Borrado lógico
    public void eliminar(Long id) {
        buscar(id).setActivo(false);
    }

    private FlujoResponse guardar(Flujo flujo, FlujoRequest request) {
        flujo.setNombre(request.nombre().trim());
        flujo.setDescripcion(request.descripcion());
        flujo.setOrden(request.orden());
        return FlujoResponse.de(repository.saveAndFlush(flujo));
    }

    private Flujo buscar(Long id) {
        return repository.findByIdAndActivoTrue(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Flujo no encontrado"));
    }

    private Aplicacion buscarAplicacion(Long id) {
        return aplicacionRepository.findByIdAndActivoTrue(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Aplicación no encontrada"));
    }

    private ResponseStatusException ordenDuplicado() {
        return new ResponseStatusException(
                HttpStatus.CONFLICT, "Ya existe un flujo con ese orden en la aplicación");
    }
}
