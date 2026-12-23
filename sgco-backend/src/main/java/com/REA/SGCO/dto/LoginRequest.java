package com.REA.SGCO.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record LoginRequest(
        @NotBlank String correo,
        @NotBlank @Size(max = 72) String contrasena) {
}
