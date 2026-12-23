package com.REA.SGCO.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.REA.SGCO.entity.Adjunto;

public interface AdjuntoRepository extends JpaRepository<Adjunto, Long> {

    Optional<Adjunto> findByIdAndActivoTrue(Long id);

    List<Adjunto> findByPasoIdAndActivoTrueOrderById(Long idPaso);
}
