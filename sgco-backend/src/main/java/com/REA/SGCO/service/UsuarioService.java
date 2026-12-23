package com.REA.SGCO.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.REA.SGCO.dto.UsuarioActualizarRequest;
import com.REA.SGCO.dto.UsuarioCrearRequest;
import com.REA.SGCO.dto.UsuarioResponse;
import com.REA.SGCO.entity.Rol;
import com.REA.SGCO.entity.Usuario;
import com.REA.SGCO.repository.UsuarioRepository;

@Service
@Transactional
public class UsuarioService {

    private final UsuarioRepository repository;
    private final PasswordEncoder encoder;

    public UsuarioService(UsuarioRepository repository, PasswordEncoder encoder) {
        this.repository = repository;
        this.encoder = encoder;
    }

    @Transactional(readOnly = true)
    public List<UsuarioResponse> listar() {
        return repository.findByActivoTrueOrderByNombre().stream()
                .map(UsuarioResponse::de)
                .toList();
    }

    @Transactional(readOnly = true)
    public UsuarioResponse obtener(Long id) {
        return UsuarioResponse.de(buscar(id));
    }

    public UsuarioResponse crear(UsuarioCrearRequest request) {
        String correo = request.correo().trim();
        if (repository.existsByCorreoIgnoreCase(correo)) {
            throw correoDuplicado();
        }
        Usuario usuario = new Usuario();
        usuario.setNombre(request.nombre().trim());
        usuario.setCorreo(correo);
        usuario.setRol(request.rol());
        usuario.setContrasena(encoder.encode(request.contrasena()));
        return UsuarioResponse.de(repository.saveAndFlush(usuario));
    }

    public UsuarioResponse actualizar(Long id, UsuarioActualizarRequest request) {
        Usuario usuario = buscar(id);
        String correo = request.correo().trim();

        if (repository.existsByCorreoIgnoreCaseAndIdNot(correo, id)) {
            throw correoDuplicado();
        }
        // No se puede quitar el rol ADMIN al último administrador
        if (usuario.getRol() == Rol.ADMIN && request.rol() != Rol.ADMIN) {
            validarQueNoSeaElUltimoAdmin();
        }

        usuario.setNombre(request.nombre().trim());
        usuario.setCorreo(correo);
        usuario.setRol(request.rol());
        if (request.contrasena() != null && !request.contrasena().isBlank()) {
            usuario.setContrasena(encoder.encode(request.contrasena()));
        }
        return UsuarioResponse.de(repository.saveAndFlush(usuario));
    }

    // Borrado lógico
    public void eliminar(Long id, String correoActual) {
        Usuario usuario = buscar(id);

        if (usuario.getCorreo().equalsIgnoreCase(correoActual)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "No puedes eliminar tu propio usuario");
        }
        if (usuario.getRol() == Rol.ADMIN) {
            validarQueNoSeaElUltimoAdmin();
        }
        usuario.setActivo(false);
    }

    private void validarQueNoSeaElUltimoAdmin() {
        if (repository.countByRolAndActivoTrue(Rol.ADMIN) <= 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Debe existir al menos un administrador activo");
        }
    }

    private Usuario buscar(Long id) {
        return repository.findByIdAndActivoTrue(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Usuario no encontrado"));
    }

    private ResponseStatusException correoDuplicado() {
        return new ResponseStatusException(
                HttpStatus.CONFLICT, "Ya existe un usuario con ese correo");
    }
}