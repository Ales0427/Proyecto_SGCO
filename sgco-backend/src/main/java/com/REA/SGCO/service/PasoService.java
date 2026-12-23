package com.REA.SGCO.service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.REA.SGCO.dto.PasoArbolResponse;
import com.REA.SGCO.dto.PasoRequest;
import com.REA.SGCO.dto.PasoResponse;
import com.REA.SGCO.entity.Flujo;
import com.REA.SGCO.entity.Paso;
import com.REA.SGCO.repository.FlujoRepository;
import com.REA.SGCO.repository.PasoRepository;



@Service
@Transactional
public class PasoService {

    private final PasoRepository repository;
    private final FlujoRepository flujoRepository;

    public PasoService(PasoRepository repository, FlujoRepository flujoRepository) {
        this.repository = repository;
        this.flujoRepository = flujoRepository;
    }

    @Transactional(readOnly = true)
    public List<PasoArbolResponse> arbol(Long idFlujo) {
        buscarFlujo(idFlujo);
        List<Paso> todos = repository.findByFlujoIdAndActivoTrueOrderByOrden(idFlujo);

        Map<Long, List<PasoArbolResponse>> hijosPorPadre = todos.stream()
                .filter(p -> p.getPadre() != null)
                .collect(Collectors.groupingBy(
                        p -> p.getPadre().getId(),
                        Collectors.mapping(PasoArbolResponse::hoja, Collectors.toList())));

        return todos.stream()
                .filter(p -> p.getPadre() == null)
                .map(p -> PasoArbolResponse.de(p, hijosPorPadre.getOrDefault(p.getId(), List.of())))
                .toList();
    }

    @Transactional(readOnly = true)
    public PasoResponse obtener(Long id) {
        return PasoResponse.de(buscar(id));
    }

    public PasoResponse crearGeneral(Long idFlujo, PasoRequest request) {
        Flujo flujo = buscarFlujo(idFlujo);
        validarOrden(repository.findByFlujoIdAndPadreIsNullAndActivoTrue(idFlujo),
                request.orden(), null);
        Paso paso = new Paso();
        paso.setFlujo(flujo);
        return guardar(paso, request);
    }

    public PasoResponse crearHijo(Long idPadre, PasoRequest request) {
        Paso padre = buscar(idPadre);
        if (padre.getPadre() != null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Solo se permiten dos niveles: un paso específico no puede tener hijos");
        }
        validarOrden(repository.findByPadreIdAndActivoTrue(idPadre), request.orden(), null);
        Paso paso = new Paso();
        paso.setPadre(padre);
        paso.setFlujo(padre.getFlujo());
        return guardar(paso, request);
    }

    public PasoResponse actualizar(Long id, PasoRequest request) {
        Paso paso = buscar(id);
        List<Paso> hermanos = paso.getPadre() == null
                ? repository.findByFlujoIdAndPadreIsNullAndActivoTrue(paso.getFlujo().getId())
                : repository.findByPadreIdAndActivoTrue(paso.getPadre().getId());
        validarOrden(hermanos, request.orden(), id);
        return guardar(paso, request);
    }

    // Borrado lógico; si es general, también desactiva sus hijos
    public void eliminar(Long id) {
        Paso paso = buscar(id);
        paso.setActivo(false);
        if (paso.getPadre() == null) {
            repository.findByPadreIdAndActivoTrue(id).forEach(h -> h.setActivo(false));
        }
    }

    private void validarOrden(List<Paso> hermanos, Integer orden, Long idActual) {
        boolean repetido = hermanos.stream()
                .anyMatch(h -> h.getOrden().equals(orden) && !h.getId().equals(idActual));
        if (repetido) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Ya existe un paso con ese orden en este nivel");
        }
    }

    private PasoResponse guardar(Paso paso, PasoRequest request) {
        paso.setNombre(request.nombre().trim());
        paso.setDescripcion(request.descripcion());
        paso.setOrden(request.orden());
        return PasoResponse.de(repository.saveAndFlush(paso));
    }

    private Paso buscar(Long id) {
        return repository.findByIdAndActivoTrue(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Paso no encontrado"));
    }

    private Flujo buscarFlujo(Long id) {
        return flujoRepository.findByIdAndActivoTrue(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Flujo no encontrado"));
    }
}