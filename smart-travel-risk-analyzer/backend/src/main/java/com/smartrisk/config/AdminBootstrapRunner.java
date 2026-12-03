package com.smartrisk.config;

import com.smartrisk.entity.Admin;
import com.smartrisk.repository.AdminRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.env.Environment;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import java.util.Arrays;

/**
 * Provisions or rotates the administrator account from environment variables
 * (ADMIN_EMAIL / ADMIN_PASSWORD) without altering Flyway migration checksums.
 */
@Component
public class AdminBootstrapRunner implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminBootstrapRunner.class);

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final Environment environment;
    private final String bootstrapEmail;
    private final String bootstrapPassword;

    public AdminBootstrapRunner(
            AdminRepository adminRepository,
            PasswordEncoder passwordEncoder,
            Environment environment,
            @Value("${app.admin.bootstrap-email:}") String bootstrapEmail,
            @Value("${app.admin.bootstrap-password:}") String bootstrapPassword) {
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
        this.environment = environment;
        this.bootstrapEmail = bootstrapEmail;
        this.bootstrapPassword = bootstrapPassword;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (StringUtils.hasText(bootstrapEmail) && StringUtils.hasText(bootstrapPassword)) {
            Admin admin = adminRepository.findByEmail(bootstrapEmail).orElseGet(Admin::new);
            admin.setEmail(bootstrapEmail.trim());
            admin.setPasswordHash(passwordEncoder.encode(bootstrapPassword));
            adminRepository.save(admin);
            log.info("Administrator account provisioned/updated via environment configuration: {}", admin.getEmail());
        }

        boolean isProd = Arrays.asList(environment.getActiveProfiles()).contains("prod");
        adminRepository.findByEmail("admin@smartrisk.com").ifPresent(seeded -> {
            String hash = seeded.getPasswordHash();
            boolean validBcrypt = hash != null && hash.length() == 60 && hash.startsWith("$2");
            if (isProd) {
                if (!validBcrypt || passwordEncoder.matches("admin123", hash)) {
                    log.warn("SECURITY AUDIT ALERT: Default seeded admin (admin@smartrisk.com) needs a valid production password. Set ADMIN_EMAIL=admin@smartrisk.com and a strong ADMIN_PASSWORD.");
                }
            } else if (!validBcrypt && !StringUtils.hasText(bootstrapEmail)) {
                // Ensure local dev demo login works when V1 contains a truncated placeholder hash
                seeded.setPasswordHash(passwordEncoder.encode("admin123"));
                adminRepository.save(seeded);
                log.info("Normalized default dev admin password hash for admin@smartrisk.com");
            }
        });
    }
}
