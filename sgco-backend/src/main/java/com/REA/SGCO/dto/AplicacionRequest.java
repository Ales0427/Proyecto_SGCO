package com.REA.SGCO.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AplicacionRequest(
        @NotBlank @Size(max = 100) String nombre,
        @Size(max = 500) String descripcion) {
}