package com.REA.SGCO.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.REA.SGCO.entity.Paso;

public interface PasoRepository extends JpaRepository<Paso, Long> {

    Optional<Paso> findByIdAndActivoTrue(Long id);

    // Todos los pasos activos del flujo (generales y específicos)
    List<Paso> findByFlujoIdAndActivoTrueOrderByOrden(Long idFlujo);

    // Hermanos generales: mismo flujo y sin padre
    List<Paso> findByFlujoIdAndPadreIsNullAndActivoTrue(Long idFlujo);

    // Hermanos específicos: mismo padre
    List<Paso> findByPadreIdAndActivoTrue(Long idPadre);
}
