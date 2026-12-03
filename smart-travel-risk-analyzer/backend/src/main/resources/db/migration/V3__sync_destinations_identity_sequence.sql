-- Flyway Migration V3: Synchronize Identity Sequence for Seeded Destinations
-- V1 inserts explicit IDs 1..10; advance the identity sequence so subsequent inserts start at 11.
ALTER TABLE destinations ALTER COLUMN id RESTART WITH 11;
