package com.smartrisk.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Token Bucket API Rate Limiting Filter for DDoS & Scraping Protection.
 * Tracks client IP addresses and enforces rate limits on public endpoints.
 */
@Component
public class RateLimitingFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(RateLimitingFilter.class);
    
    // Bucket configuration: Max 30 tokens per minute per IP
    private static final int MAX_BUCKET_CAPACITY = 30;
    private static final long REPLENISH_INTERVAL_MS = 60000L; // 1 minute

    private final Map<String, TokenBucket> buckets = new ConcurrentHashMap<>();

    private static class TokenBucket {
        int tokens;
        long lastRefillTimestamp;

        TokenBucket(int initialTokens) {
            this.tokens = initialTokens;
            this.lastRefillTimestamp = System.currentTimeMillis();
        }

        synchronized boolean tryConsume() {
            long now = System.currentTimeMillis();
            if (now - lastRefillTimestamp > REPLENISH_INTERVAL_MS) {
                tokens = MAX_BUCKET_CAPACITY;
                lastRefillTimestamp = now;
            }
            if (tokens > 0) {
                tokens--;
                return true;
            }
            return false;
        }

        synchronized int getTokens() {
            return tokens;
        }
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        String uri = request.getRequestURI();

        // Apply Rate Limiting primarily to sensitive/public endpoints
        if (uri.startsWith("/api/analyze") || uri.startsWith("/api/admin/login")) {
            String clientIp = getClientIP(request);
            TokenBucket bucket = buckets.computeIfAbsent(clientIp, ip -> new TokenBucket(MAX_BUCKET_CAPACITY));

            if (!bucket.tryConsume()) {
                log.warn("Rate limit exceeded for IP: {} on URI: {}", clientIp, uri);
                response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
                response.setContentType("application/json");
                response.setHeader("X-RateLimit-Limit", String.valueOf(MAX_BUCKET_CAPACITY));
                response.setHeader("X-RateLimit-Remaining", "0");
                response.setHeader("Retry-After", "60");

                String jsonError = String.format(
                        "{\"status\":429,\"error\":\"Too Many Requests\",\"message\":\"API rate limit exceeded. Please wait before submitting additional requests.\",\"path\":\"%s\"}",
                        uri
                );
                response.getWriter().write(jsonError);
                return;
            }

            response.setHeader("X-RateLimit-Limit", String.valueOf(MAX_BUCKET_CAPACITY));
            response.setHeader("X-RateLimit-Remaining", String.valueOf(bucket.getTokens()));
        }

        filterChain.doFilter(request, response);
    }

    private String getClientIP(HttpServletRequest request) {
        String xfHeader = request.getHeader("X-Forwarded-For");
        if (xfHeader == null || xfHeader.isEmpty()) {
            return request.getRemoteAddr();
        }
        return xfHeader.split(",")[0].trim();
    }
}
