package com.REA.SGCO.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record FlujoRequest(
@NotBlank @Size(max=150) String nombre,
@Size(max = 500) String descripcion,
@NotNull @Positive Integer orden)



{}