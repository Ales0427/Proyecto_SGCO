package com.REA.SGCO.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI sgcoOpenApi() {
        return new OpenAPI().info(new Info()
                .title("SGCO API")
                .description("Sistema de gestión del conocimiento operativo")
                .version("1.0"));
    }
}