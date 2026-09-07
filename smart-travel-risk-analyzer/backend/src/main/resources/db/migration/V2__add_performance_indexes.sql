-- Flyway Migration V2: Database Performance Indexes
-- Optimize query lookup speeds for destinations, risk data, and travel telemetry

CREATE INDEX IF NOT EXISTS idx_destinations_country ON destinations(country);
CREATE INDEX IF NOT EXISTS idx_destinations_name ON destinations(name);
CREATE INDEX IF NOT EXISTS idx_risk_data_dest_id ON risk_data(destination_id);
CREATE INDEX IF NOT EXISTS idx_travel_analyses_dest_id ON travel_analyses(destination_id);
CREATE INDEX IF NOT EXISTS idx_travel_analyses_created_at ON travel_analyses(created_at);
CREATE INDEX IF NOT EXISTS idx_travel_analyses_risk_level ON travel_analyses(risk_level);
CREATE INDEX IF NOT EXISTS idx_travel_analyses_composite ON travel_analyses(destination_id, created_at);
