package com.REA.SGCO.dto;

import jakarta.validation.constraints.NotBlank;

public record SolucionRequest(@NotBlank String descripcion) {
}