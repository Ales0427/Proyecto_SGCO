package com.REA.SGCO.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.REA.SGCO.dto.CambioContraseñaRequest;
import com.REA.SGCO.dto.LoginRequest;
import com.REA.SGCO.dto.LoginResponse;
import com.REA.SGCO.service.AuthService;

import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return service.login(request);
    }

    // Cualquier usuario autenticado cambia su propia contraseña
    @PutMapping("/contrasena")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void cambiarContrasena(Authentication autenticacion,
                                  @Valid @RequestBody CambioContraseñaRequest request) {
        service.cambiarContrasena(autenticacion.getName(), request);
    }
}

