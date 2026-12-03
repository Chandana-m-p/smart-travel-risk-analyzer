package com.smartrisk;

import com.smartrisk.config.AdminBootstrapRunner;
import com.smartrisk.entity.Admin;
import com.smartrisk.entity.Destination;
import com.smartrisk.repository.AdminRepository;
import com.smartrisk.repository.DestinationRepository;
import com.smartrisk.security.JwtTokenProvider;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.DefaultApplicationArguments;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.env.MockEnvironment;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest
@Transactional
class ProductionReadinessTests {

    @Autowired
    private DestinationRepository destinationRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Test
    void jwtProviderRejectsDefaultSecretInProdProfile() {
        MockEnvironment prodEnv = new MockEnvironment().withProperty("spring.profiles.active", "prod");
        prodEnv.setActiveProfiles("prod");

        assertThatThrownBy(() -> new JwtTokenProvider(
                "SmartTravelRiskAnalyzerSecretKeyThatIsAtLeast256BitsLongForHMACSHA256",
                "",
                86400000L,
                prodEnv))
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("JWT_SECRET");
    }

    @Test
    void jwtProviderRejectsShortSecret() {
        MockEnvironment devEnv = new MockEnvironment();
        devEnv.setActiveProfiles("dev");

        assertThatThrownBy(() -> new JwtTokenProvider("too-short", "", 86400000L, devEnv))
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("32 bytes");
    }

    @Test
    void jwtProviderIssuesAndValidatesTokenWithoutRotatedSecret() {
        MockEnvironment prodEnv = new MockEnvironment();
        prodEnv.setActiveProfiles("prod");

        JwtTokenProvider provider = new JwtTokenProvider(
                "StrongProdSecretKeyThatIsDefinitelyLongEnoughForHS256!",
                "",
                86400000L,
                prodEnv);

        String token = provider.generateToken("security@smartrisk.com");
        assertThat(provider.validateToken(token)).isTrue();
        assertThat(provider.getEmailFromToken(token)).isEqualTo("security@smartrisk.com");
    }

    @Test
    void destinationIdentitySequenceStartsAfterSeededRows() {
        Destination dest = new Destination();
        dest.setName("Zurich");
        dest.setCountry("Switzerland");

        Destination saved = destinationRepository.save(dest);
        assertThat(saved.getId()).isGreaterThanOrEqualTo(11L);
    }

    @Test
    void adminBootstrapRunnerProvisionsConfiguredAdmin() {
        MockEnvironment prodEnv = new MockEnvironment();
        prodEnv.setActiveProfiles("prod");

        AdminBootstrapRunner runner = new AdminBootstrapRunner(
                adminRepository,
                passwordEncoder,
                prodEnv,
                "ops@smartrisk.com",
                "SuperStrongOpsPass#2026");

        runner.run(new DefaultApplicationArguments());

        Admin provisioned = adminRepository.findByEmail("ops@smartrisk.com").orElseThrow();
        assertThat(passwordEncoder.matches("SuperStrongOpsPass#2026", provisioned.getPasswordHash())).isTrue();
    }
}
