package com.smartrisk.controller;

import com.smartrisk.entity.Admin;
import com.smartrisk.entity.Destination;
import com.smartrisk.repository.AdminRepository;
import com.smartrisk.repository.DestinationRepository;
import com.smartrisk.repository.TravelAnalysisRepository;
import com.smartrisk.security.JwtTokenProvider;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private static final Logger log = LoggerFactory.getLogger(AdminController.class);

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private DestinationRepository destinationRepository;

    @Autowired
    private TravelAnalysisRepository travelAnalysisRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @Value("${app.cookie.secure:false}")
    private boolean cookieSecure;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        if (email == null || password == null) {
            return ResponseEntity.badRequest().body("Email and password are required");
        }

        Optional<Admin> admin = adminRepository.findByEmail(email);
        boolean isMatch = admin.isPresent() && passwordEncoder.matches(password, admin.get().getPasswordHash());

        if (isMatch) {
            String token = jwtTokenProvider.generateToken(email);
            log.info("Admin user {} successfully authenticated", email);

            ResponseCookie cookie = ResponseCookie.from("adminToken", token)
                    .httpOnly(true)
                    .secure(cookieSecure)
                    .path("/")
                    .maxAge(86400)
                    .sameSite("Lax")
                    .build();

            Map<String, String> response = new HashMap<>();
            response.put("token", token);
            response.put("email", email);
            return ResponseEntity.ok()
                    .header(HttpHeaders.SET_COOKIE, cookie.toString())
                    .body(response);
        }
        
        log.warn("Failed login attempt for admin email: {}", email);
        return ResponseEntity.status(401).body("Invalid credentials");
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        ResponseCookie cookie = ResponseCookie.from("adminToken", "")
                .httpOnly(true)
                .secure(cookieSecure)
                .path("/")
                .maxAge(0)
                .sameSite("Lax")
                .build();
        log.info("Admin logout initiated; adminToken cookie cleared");
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(Map.of("message", "Logged out successfully"));
    }

    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboardStats() {
        long totalDestinations = destinationRepository.count();
        long totalAnalyses = travelAnalysisRepository.count();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalDestinations", totalDestinations);
        stats.put("totalAnalyses", totalAnalyses);

        return ResponseEntity.ok(stats);
    }
    
    // CRUD for destinations
    @CacheEvict(value = {"destinations", "destination_details"}, allEntries = true)
    @PostMapping("/destinations")
    public ResponseEntity<?> createDestination(@RequestBody Destination destination) {
        if (destination.getRiskData() != null) {
            destination.getRiskData().setDestination(destination);
        }
        Destination saved = destinationRepository.save(destination);
        log.info("Created new destination entry ID {}: {}", saved.getId(), saved.getName());
        return ResponseEntity.ok(saved);
    }

    @CacheEvict(value = {"destinations", "destination_details"}, allEntries = true)
    @PutMapping("/destinations/{id}")
    public ResponseEntity<?> updateDestination(@PathVariable Long id, @RequestBody Destination updated) {
        return destinationRepository.findById(id).map(dest -> {
            dest.setName(updated.getName());
            dest.setCountry(updated.getCountry());
            dest.setDescription(updated.getDescription());
            dest.setBestTravelSeason(updated.getBestTravelSeason());
            dest.setCurrency(updated.getCurrency());
            dest.setLanguages(updated.getLanguages());
            dest.setEmergencyPolice(updated.getEmergencyPolice());
            dest.setEmergencyAmbulance(updated.getEmergencyAmbulance());
            dest.setEmergencyFire(updated.getEmergencyFire());
            
            if (updated.getRiskData() != null) {
                if (dest.getRiskData() == null) {
                    updated.getRiskData().setDestination(dest);
                    dest.setRiskData(updated.getRiskData());
                } else {
                    dest.getRiskData().setSecurityScore(updated.getRiskData().getSecurityScore());
                    dest.getRiskData().setCrimeScore(updated.getRiskData().getCrimeScore());
                    dest.getRiskData().setWeatherScore(updated.getRiskData().getWeatherScore());
                    dest.getRiskData().setHealthScore(updated.getRiskData().getHealthScore());
                    dest.getRiskData().setTransportScore(updated.getRiskData().getTransportScore());
                    dest.getRiskData().setPoliticalScore(updated.getRiskData().getPoliticalScore());
                }
            }
            Destination saved = destinationRepository.save(dest);
            log.info("Updated destination entry ID {}: {}", saved.getId(), saved.getName());
            return ResponseEntity.ok(saved);
        }).orElse(ResponseEntity.notFound().build());
    }

    @CacheEvict(value = {"destinations", "destination_details"}, allEntries = true)
    @DeleteMapping("/destinations/{id}")
    public ResponseEntity<?> deleteDestination(@PathVariable Long id) {
        if (destinationRepository.existsById(id)) {
            destinationRepository.deleteById(id);
            log.info("Deleted destination ID {}", id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/analyses")
    public ResponseEntity<?> getAnalyses(@PageableDefault(size = 10, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(travelAnalysisRepository.findAll(pageable));
    }
}
