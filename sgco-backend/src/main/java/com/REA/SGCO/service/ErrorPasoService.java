package com.REA.SGCO.service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.REA.SGCO.dto.ErrorPasoRequest;
import com.REA.SGCO.dto.ErrorPasoResponse;
import com.REA.SGCO.dto.SolucionResponse;
import com.REA.SGCO.entity.ErrorPaso;
import com.REA.SGCO.entity.Paso;
import com.REA.SGCO.entity.Solucion;
import com.REA.SGCO.repository.ErrorPasoRepository;
import com.REA.SGCO.repository.PasoRepository;
import com.REA.SGCO.repository.SolucionRepository;

@Service
@Transactional
public class ErrorPasoService {

    private final ErrorPasoRepository repository;
    private final PasoRepository pasoRepository;
    private final SolucionRepository solucionRepository;

    public ErrorPasoService(ErrorPasoRepository repository, PasoRepository pasoRepository,
                            SolucionRepository solucionRepository) {
        this.repository = repository;
        this.pasoRepository = pasoRepository;
        this.solucionRepository = solucionRepository;
    }

    @Transactional(readOnly = true)
    public List<ErrorPasoResponse> listarPorPaso(Long idPaso) {
        buscarPaso(idPaso);
        List<ErrorPaso> errores = repository.findByPasoIdAndActivoTrueOrderByNombre(idPaso);
        if (errores.isEmpty()) {
            return List.of();
        }
        List<Long> ids = errores.stream().map(ErrorPaso::getId).toList();

        // Una sola consulta para las soluciones de todos los errores
        Map<Long, List<SolucionResponse>> solucionesPorError = solucionRepository
                .findByErrorIdInAndActivoTrueOrderById(ids).stream()
                .collect(Collectors.groupingBy(
                        s -> s.getError().getId(),
                        Collectors.mapping(SolucionResponse::de, Collectors.toList())));

        return errores.stream()
                .map(e -> ErrorPasoResponse.de(e, solucionesPorError.getOrDefault(e.getId(), List.of())))
                .toList();
    }

    @Transactional(readOnly = true)
    public ErrorPasoResponse obtener(Long id) {
        return conSoluciones(buscar(id));
    }

    public ErrorPasoResponse crear(Long idPaso, ErrorPasoRequest request) {
        ErrorPaso error = new ErrorPaso();
        error.setPaso(buscarPaso(idPaso));
        return guardar(error, request);
    }

    public ErrorPasoResponse actualizar(Long id, ErrorPasoRequest request) {
        return guardar(buscar(id), request);
    }

    // Borrado lógico; también desactiva sus soluciones
    public void eliminar(Long id) {
        ErrorPaso error = buscar(id);
        error.setActivo(false);
        solucionRepository.findByErrorIdAndActivoTrueOrderById(id)
                .forEach(s -> s.setActivo(false));
    }

    private ErrorPasoResponse guardar(ErrorPaso error, ErrorPasoRequest request) {
        error.setCodigo(request.codigo());
        error.setNombre(request.nombre().trim());
        error.setDescripcion(request.descripcion());
        return conSoluciones(repository.saveAndFlush(error));
    }

    private ErrorPasoResponse conSoluciones(ErrorPaso error) {
        List<Solucion> soluciones = solucionRepository
                .findByErrorIdAndActivoTrueOrderById(error.getId());
        return ErrorPasoResponse.de(error, soluciones.stream().map(SolucionResponse::de).toList());
    }

    private ErrorPaso buscar(Long id) {
        return repository.findByIdAndActivoTrue(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Error no encontrado"));
    }

    private Paso buscarPaso(Long id) {
        return pasoRepository.findByIdAndActivoTrue(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Paso no encontrado"));
    }
}
