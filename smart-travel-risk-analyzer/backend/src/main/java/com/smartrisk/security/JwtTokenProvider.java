package com.smartrisk.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Date;

@Component
public class JwtTokenProvider {

    private static final Logger log = LoggerFactory.getLogger(JwtTokenProvider.class);
    private static final String DEFAULT_DEV_SECRET_MARKER = "SmartTravelRiskAnalyzerSecretKey";

    private final SecretKey key;
    private final SecretKey secondaryKey;
    private final long jwtExpirationMs;

    public JwtTokenProvider(
            @Value("${app.jwt.secret:SmartTravelRiskAnalyzerSecretKeyThatIsAtLeast256BitsLongForHMACSHA256}") String secret,
            @Value("${app.jwt.rotated-secret:}") String rotatedSecret,
            @Value("${app.jwt.expiration-ms:86400000}") long jwtExpirationMs,
            Environment environment) {
        boolean isProd = Arrays.asList(environment.getActiveProfiles()).contains("prod");

        if (!StringUtils.hasText(secret) || secret.getBytes(StandardCharsets.UTF_8).length < 32) {
            throw new IllegalStateException("app.jwt.secret must be at least 32 bytes (256 bits) for HMAC-SHA256.");
        }
        if (isProd && secret.contains(DEFAULT_DEV_SECRET_MARKER)) {
            throw new IllegalStateException("Production profile cannot start with the default development JWT secret. Set JWT_SECRET.");
        }

        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.secondaryKey = StringUtils.hasText(rotatedSecret)
                ? Keys.hmacShaKeyFor(rotatedSecret.getBytes(StandardCharsets.UTF_8))
                : null;
        this.jwtExpirationMs = jwtExpirationMs;

        if (secret.contains(DEFAULT_DEV_SECRET_MARKER)) {
            log.warn("SECURITY AUDIT ALERT: Using default JWT secret key. Production environments MUST inject dynamic secret keys via Vault/AWS Secrets Manager.");
        } else {
            log.info("SECURITY AUDIT: Dynamic JWT Signing Key initialized from environment/secret manager.");
        }
    }

    public String generateToken(String email) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + jwtExpirationMs);

        return Jwts.builder()
                .subject(email)
                .issuedAt(now)
                .expiration(expiryDate)
                .signWith(key)
                .compact();
    }

    public String getEmailFromToken(String token) {
        try {
            Claims claims = Jwts.parser()
                    .verifyWith(key)
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();
            return claims.getSubject();
        } catch (JwtException e) {
            if (secondaryKey == null) {
                throw e;
            }
            // Fallback: Verify using secondary rotated key during secret rotation window
            Claims claims = Jwts.parser()
                    .verifyWith(secondaryKey)
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();
            return claims.getSubject();
        }
    }

    public boolean validateToken(String token) {
        try {
            Jwts.parser().verifyWith(key).build().parseSignedClaims(token);
            return true;
        } catch (JwtException e) {
            if (secondaryKey != null) {
                try {
                    // Check if valid under secondary rotated key
                    Jwts.parser().verifyWith(secondaryKey).build().parseSignedClaims(token);
                    return true;
                } catch (JwtException ex) {
                    log.error("Invalid JWT signature/token under primary and rotated keys: {}", ex.getMessage());
                }
            } else {
                log.error("Invalid JWT signature/token: {}", e.getMessage());
            }
        } catch (IllegalArgumentException e) {
            log.error("Invalid JWT claims string: {}", e.getMessage());
        }
        return false;
    }
}
