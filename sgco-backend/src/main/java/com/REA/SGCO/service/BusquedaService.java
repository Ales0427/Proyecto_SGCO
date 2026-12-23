package com.REA.SGCO.service;

import java.util.List;
import java.util.Locale;

import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.REA.SGCO.dto.ResultadoBusquedaResponse;
import com.REA.SGCO.repository.ErrorPasoRepository;

 

 
@Service
@Transactional(readOnly = true)
public class BusquedaService {

    private static final int MAXIMO_RESULTADOS = 50;

    private final ErrorPasoRepository errorRepository;

    public BusquedaService(ErrorPasoRepository errorRepository) {
        this.errorRepository = errorRepository;
    }

    public List<ResultadoBusquedaResponse> buscarErrores(String texto) {
        String limpio = texto == null ? "" : texto.trim();
        if (limpio.length() < 2) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "El texto de búsqueda debe tener al menos 2 caracteres");
        }
        String patron = "%" + limpio.toLowerCase(Locale.ROOT) + "%";
        return errorRepository.buscar(patron, PageRequest.of(0, MAXIMO_RESULTADOS)).stream()
                .map(ResultadoBusquedaResponse::de)
                .toList();
    }
}
