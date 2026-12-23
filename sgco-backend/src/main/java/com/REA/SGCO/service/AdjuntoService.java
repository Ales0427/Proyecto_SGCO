package com.REA.SGCO.service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Locale;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import com.REA.SGCO.dto.AdjuntoDetalleResponse;
import com.REA.SGCO.dto.AdjuntoResponse;
import com.REA.SGCO.entity.Adjunto;
import com.REA.SGCO.entity.Paso;
import com.REA.SGCO.repository.AdjuntoRepository;
import com.REA.SGCO.repository.PasoRepository;



@Service
@Transactional
public class AdjuntoService {

    private final AdjuntoRepository repository;
    private final PasoRepository pasoRepository;

    public AdjuntoService(AdjuntoRepository repository, PasoRepository pasoRepository) {
        this.repository = repository;
        this.pasoRepository = pasoRepository;
    }

    @Transactional(readOnly = true)
    public List<AdjuntoResponse> listarPorPaso(Long idPaso) {
        buscarPaso(idPaso);
        return repository.findByPasoIdAndActivoTrueOrderById(idPaso).stream()
                .map(AdjuntoResponse::de)
                .toList();
    }

    @Transactional(readOnly = true)
    public AdjuntoDetalleResponse obtener(Long id) {
        return AdjuntoDetalleResponse.de(buscar(id));
    }

    public AdjuntoResponse crear(Long idPaso, MultipartFile archivo) {
        Paso paso = buscarPaso(idPaso);

        if (archivo == null || archivo.isEmpty()) {
            throw error("El archivo está vacío");
        }
        String nombre = StringUtils.cleanPath(
                archivo.getOriginalFilename() == null ? "" : archivo.getOriginalFilename());
        String tipo = extension(nombre);
        if (!tipo.equals("md") && !tipo.equals("html")) {
            throw error("Solo se permiten archivos .md o .html");
        }
        if (nombre.length() > 200) {
            throw error("El nombre del archivo es demasiado largo");
        }

        Adjunto adjunto = new Adjunto();
        adjunto.setPaso(paso);
        adjunto.setNombreArchivo(nombre);
        adjunto.setTipo(tipo);
        adjunto.setContenido(leer(archivo));
        return AdjuntoResponse.de(repository.saveAndFlush(adjunto));
    }

    // Borrado lógico
    public void eliminar(Long id) {
        buscar(id).setActivo(false);
    }

    private String leer(MultipartFile archivo) {
        try {
            return new String(archivo.getBytes(), StandardCharsets.UTF_8);
        } catch (IOException e) {
            throw error("No se pudo leer el archivo");
        }
    }

    private String extension(String nombre) {
        int punto = nombre.lastIndexOf('.');
        return punto < 0 ? "" : nombre.substring(punto + 1).toLowerCase(Locale.ROOT);
    }

    private ResponseStatusException error(String mensaje) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, mensaje);
    }

    private Adjunto buscar(Long id) {
        return repository.findByIdAndActivoTrue(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Adjunto no encontrado"));
    }

    private Paso buscarPaso(Long id) {
        return pasoRepository.findByIdAndActivoTrue(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Paso no encontrado"));
    }
}

