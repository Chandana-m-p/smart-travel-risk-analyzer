package com.smartrisk.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * Real-Time Threat Alert Controller utilizing Server-Sent Events (SSE).
 * Streams live regional crisis alerts, weather hazard warnings, and security status updates to active client sessions.
 */
@RestController
@RequestMapping("/api/threats")
public class ThreatAlertController {

    private static final Logger log = LoggerFactory.getLogger(ThreatAlertController.class);
    private final List<SseEmitter> activeEmitters = new CopyOnWriteArrayList<>();

    @GetMapping(value = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter streamThreatAlerts() {
        SseEmitter emitter = new SseEmitter(180_000L); // 3-minute session timeout
        activeEmitters.add(emitter);

        emitter.onCompletion(() -> activeEmitters.remove(emitter));
        emitter.onTimeout(() -> activeEmitters.remove(emitter));
        emitter.onError((ex) -> activeEmitters.remove(emitter));

        // Initial heartbeat event upon connection establish
        try {
            emitter.send(SseEmitter.event()
                    .name("INIT")
                    .data(Map.of("message", "Connected to Sentinel Live Threat Feed", "status", "STREAMING")));
        } catch (IOException e) {
            emitter.completeWithError(e);
        }

        return emitter;
    }

    @GetMapping("/live")
    public List<Map<String, Object>> getLiveAlerts() {
        return List.of(
            Map.of("id", 1, "city", "Tokyo, Japan", "score", 15, "level", "VERY LOW", "text", "All security systems green. Optimal travel window."),
            Map.of("id", 2, "city", "Paris, France", "score", 48, "level", "MEDIUM", "text", "Civil protest scheduled in Sector 4. High security presence."),
            Map.of("id", 3, "city", "Dubai, UAE", "score", 20, "level", "LOW", "text", "Extreme heat warning (41°C). Maintain hydration."),
            Map.of("id", 4, "city", "Delhi, India", "score", 70, "level", "HIGH", "text", "AQI alert & heavy rainfall expected in northern corridors."),
            Map.of("id", 5, "city", "Sydney, Australia", "score", 22, "level", "LOW", "text", "Coastal wind advisory in effect. Public transport operational.")
        );
    }
}
