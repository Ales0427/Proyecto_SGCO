package com.REA.SGCO.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.REA.SGCO.entity.Flujo;


public interface FlujoRepository extends JpaRepository<Flujo, Long> {

    List<Flujo> findByAplicacionIdAndActivoTrueOrderByOrden(Long idAplicacion);

    Optional<Flujo> findByIdAndActivoTrue(Long id);

    boolean existsByAplicacionIdAndOrdenAndActivoTrue(Long idAplicacion, Integer orden);

    boolean existsByAplicacionIdAndOrdenAndActivoTrueAndIdNot(
            Long idAplicacion, Integer orden, Long id);
}
