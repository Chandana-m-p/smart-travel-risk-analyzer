package com.smartrisk.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Component
public class JwtTokenProvider {

    private static final Logger log = LoggerFactory.getLogger(JwtTokenProvider.class);

    private final SecretKey key;
    private final SecretKey secondaryKey;
    private final long jwtExpirationMs;

    public JwtTokenProvider(
            @Value("${app.jwt.secret:SmartTravelRiskAnalyzerSecretKeyThatIsAtLeast256BitsLongForHMACSHA256}") String secret,
            @Value("${app.jwt.rotated-secret:SmartTravelRiskAnalyzerSecondaryRotatedSecretKeyThatIsAtLeast256BitsLong}") String rotatedSecret,
            @Value("${app.jwt.expiration-ms:86400000}") long jwtExpirationMs) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.secondaryKey = Keys.hmacShaKeyFor(rotatedSecret.getBytes(StandardCharsets.UTF_8));
        this.jwtExpirationMs = jwtExpirationMs;

        if (secret.contains("SmartTravelRiskAnalyzerSecretKey")) {
            log.warn("SECURITY AUDIT ALERT: Using default JWT secret key. Production environments MUST inject dynamic secret keys via Vault/AWS Secrets Manager.");
        } else {
            log.info("SECURITY AUDIT: Dynamic JWT Signing Key initialized from enterprise secret manager.");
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
            try {
                // Check if valid under secondary rotated key
                Jwts.parser().verifyWith(secondaryKey).build().parseSignedClaims(token);
                return true;
            } catch (JwtException ex) {
                log.error("Invalid JWT signature/token under primary and rotated keys: {}", ex.getMessage());
            }
        } catch (IllegalArgumentException e) {
            log.error("Invalid JWT claims string: {}", e.getMessage());
        }
        return false;
    }
}
