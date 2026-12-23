package com.REA.SGCO.repository;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.REA.SGCO.entity.Solucion;

public interface SolucionRepository extends JpaRepository<Solucion, Long> {

    Optional<Solucion> findByIdAndActivoTrue(Long id);

    List<Solucion> findByErrorIdAndActivoTrueOrderById(Long idError);

    List<Solucion> findByErrorIdInAndActivoTrueOrderById(Collection<Long> idsError);
}

