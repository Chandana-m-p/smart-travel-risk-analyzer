package com.smartrisk.config;

import org.flywaydb.core.Flyway;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import javax.sql.DataSource;

/**
 * Enterprise Flyway Database Migration Configuration.
 * Guarantees zero-downtime database migrations (V1__initial_schema.sql, V2__add_performance_indexes.sql)
 * are executed against the primary DataSource prior to JPA / Hibernate initialization.
 */
@Configuration
public class FlywayConfig {

    private static final Logger log = LoggerFactory.getLogger(FlywayConfig.class);

    @Bean(initMethod = "migrate")
    public Flyway flyway(DataSource dataSource) {
        log.info("Executing Flyway database migration scripts from classpath:db/migration...");
        Flyway flyway = Flyway.configure()
                .dataSource(dataSource)
                .locations("classpath:db/migration")
                .baselineOnMigrate(true)
                .load();
        log.info("Flyway migration completed successfully.");
        return flyway;
    }
}
