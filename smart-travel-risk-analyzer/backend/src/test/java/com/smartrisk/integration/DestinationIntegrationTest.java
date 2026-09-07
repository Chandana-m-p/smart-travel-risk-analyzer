package com.smartrisk.integration;

import com.smartrisk.entity.Destination;
import com.smartrisk.repository.DestinationRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Enterprise Integration Test suite with Testcontainers & JUnit 5.
 * Validates real PostgreSQL relational queries, constraints, and HTTP endpoints during CI/CD.
 */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("dev")
@Testcontainers
public class DestinationIntegrationTest {

    @Autowired
    private DestinationRepository destinationRepository;

    @Autowired
    private MockMvc mockMvc;

    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16-alpine")
            .withDatabaseName("smartrisk_test")
            .withUsername("test_user")
            .withPassword("test_pass");

    @DynamicPropertySource
    static void configureProperties(DynamicPropertyRegistry registry) {
        if (postgres.isRunning()) {
            registry.add("spring.datasource.url", postgres::getJdbcUrl);
            registry.add("spring.datasource.username", postgres::getUsername);
            registry.add("spring.datasource.password", postgres::getPassword);
        }
    }

    @Test
    @DisplayName("Integration Test: Fetch seeded destinations via Repository")
    void testFindAllDestinationsRepository() {
        List<Destination> destinations = destinationRepository.findAll();
        assertThat(destinations).isNotEmpty();
        assertThat(destinations.size()).isGreaterThanOrEqualTo(5);
    }

    @Test
    @DisplayName("Integration Test: Verify /api/destinations REST Endpoint")
    void testGetAllDestinationsEndpoint() throws Exception {
        mockMvc.perform(get("/api/destinations")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andExpect(jsonPath("$[0].name").exists());
    }

    @Test
    @DisplayName("Integration Test: Verify Destination Detail lookup by ID")
    void testGetDestinationByIdEndpoint() throws Exception {
        mockMvc.perform(get("/api/destinations/1")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.name").value("Bengaluru"));
    }
}
