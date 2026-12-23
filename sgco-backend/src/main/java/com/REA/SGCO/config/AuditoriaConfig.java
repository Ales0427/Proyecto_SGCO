package com.REA.SGCO.config;


import java.util.Optional;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.domain.AuditorAware;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@Configuration
@EnableJpaAuditing(modifyOnCreate = false)
public class AuditoriaConfig {

    // Fijo mientras no haya login
    @Bean
    public AuditorAware<String> usuarioActual() {
        return () -> Optional.of("admin");
    }
}
