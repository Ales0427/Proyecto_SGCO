package com.REA.SGCO.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.REA.SGCO.entity.ErrorPaso;


public interface ErrorPasoRepository extends JpaRepository<ErrorPaso, Long> {

    Optional<ErrorPaso> findByIdAndActivoTrue(Long id);

    List<ErrorPaso> findByPasoIdAndActivoTrueOrderByNombre(Long idPaso);

    // patron ya viene en minúsculas y con % a los lados
    @Query("""
            select e from ErrorPaso e
              join fetch e.paso p
              join fetch p.flujo f
              join fetch f.aplicacion a
            where e.activo = true and p.activo = true
              and f.activo = true and a.activo = true
              and (lower(e.nombre) like :patron
                   or lower(e.codigo) like :patron
                   or lower(e.descripcion) like :patron
                   or exists (select 1 from Solucion s
                              where s.error = e and s.activo = true
                                and lower(s.descripcion) like :patron))
            order by e.nombre
            """)
    List<ErrorPaso> buscar(@Param("patron") String patron, Pageable pageable);
}
