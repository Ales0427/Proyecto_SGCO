package com.REA.SGCO.service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

import com.REA.SGCO.entity.Usuario;

@Service
public class TokenService {

    private final JwtEncoder encoder;
    private final long minutosDeVida;

    public TokenService(JwtEncoder encoder,
                        @Value("${sgco.jwt.expiracion-minutos:60}") long minutosDeVida) {
        this.encoder = encoder;
        this.minutosDeVida = minutosDeVida;
    }

    public String generar(Usuario usuario) {
        Instant ahora = Instant.now();
        JwtClaimsSet datos = JwtClaimsSet.builder()
                .issuer("sgco")
                .issuedAt(ahora)
                .expiresAt(ahora.plus(minutosDeVida, ChronoUnit.MINUTES))
                .subject(usuario.getCorreo())
                .claim("rol", usuario.getRol().name())
                .claim("nombre", usuario.getNombre())
                .build();
        JwsHeader cabecera = JwsHeader.with(MacAlgorithm.HS256).build();
        return encoder.encode(JwtEncoderParameters.from(cabecera, datos)).getTokenValue();
    }

    public long getMinutosDeVida() {
        return minutosDeVida;
    }
}
