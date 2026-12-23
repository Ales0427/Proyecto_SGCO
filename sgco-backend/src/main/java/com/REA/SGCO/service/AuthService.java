package com.REA.SGCO.service;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.REA.SGCO.dto.CambioContraseñaRequest;
import com.REA.SGCO.dto.LoginRequest;
import com.REA.SGCO.dto.LoginResponse;
import com.REA.SGCO.entity.Usuario;
import com.REA.SGCO.repository.UsuarioRepository;

@Service
public class AuthService {

    private final UsuarioRepository usuarios;
    private final PasswordEncoder encoder;
    private final TokenService tokens;

    public AuthService(UsuarioRepository usuarios, PasswordEncoder encoder, TokenService tokens) {
        this.usuarios = usuarios;
        this.encoder = encoder;
        this.tokens = tokens;
    }

    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest request) {
        // Mismo mensaje si el correo no existe o la clave es incorrecta,
        // para no revelar qué correos están registrados
        Usuario usuario = usuarios.findByCorreoIgnoreCaseAndActivoTrue(request.correo().trim())
                .filter(u -> encoder.matches(request.contrasena(), u.getContrasena()))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "Correo o contraseña incorrectos"));

        return new LoginResponse(tokens.generar(usuario), "Bearer", tokens.getMinutosDeVida(),
                usuario.getNombre(), usuario.getCorreo(), usuario.getRol());
    }

    @Transactional
    public void cambiarContrasena(String correo, CambioContraseñaRequest request) {
        Usuario usuario = usuarios.findByCorreoIgnoreCaseAndActivoTrue(correo)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "Usuario no válido"));

        if (!encoder.matches(request.actual(), usuario.getContrasena())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "La contraseña actual es incorrecta");
        }
        usuario.setContrasena(encoder.encode(request.nueva()));
    }
}
