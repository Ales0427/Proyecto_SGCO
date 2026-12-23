package com.REA.SGCO.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.REA.SGCO.entity.Rol;
import com.REA.SGCO.entity.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    // Para el login
    Optional<Usuario> findByCorreoIgnoreCaseAndActivoTrue(String correo);

    Optional<Usuario> findByIdAndActivoTrue(Long id);

    List<Usuario> findByActivoTrueOrderByNombre();

    boolean existsByCorreoIgnoreCase(String correo);

    boolean existsByCorreoIgnoreCaseAndIdNot(String correo, Long id);

    // Para no dejar el sistema sin administradores
    long countByRolAndActivoTrue(Rol rol);
}
