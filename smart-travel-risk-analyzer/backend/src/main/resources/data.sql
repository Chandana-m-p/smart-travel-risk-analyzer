-- Admin Seed (password is 'admin123')
INSERT INTO admins (email, password_hash, created_at) VALUES ('admin@smartrisk.com', '$2a$10$D224qX7jJvD1L7.zQY9a1O3mP8rA5W7l7X1N9u4N8bQ5V6Z8tQ6', CURRENT_TIMESTAMP) ON CONFLICT (email) DO NOTHING;

-- Destinations Seed
INSERT INTO destinations (id, name, country, latitude, longitude, description, best_travel_season, currency, languages, emergency_police, emergency_ambulance, emergency_fire, created_at, updated_at) VALUES
(1, 'Bengaluru', 'India', 12.9716, 77.5946, 'India''s Silicon Valley, known for its pleasant climate and vibrant tech scene.', 'October to February', 'INR (Indian Rupee)', 'Kannada, English, Hindi', '100', '108', '101', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(2, 'Mumbai', 'India', 19.0760, 72.8777, 'The financial capital of India, a bustling metropolis that never sleeps.', 'November to February', 'INR (Indian Rupee)', 'Marathi, Hindi, English', '100', '108', '101', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(3, 'Delhi', 'India', 28.7041, 77.1025, 'The capital city, rich in history and culture.', 'October to March', 'INR (Indian Rupee)', 'Hindi, English, Punjabi, Urdu', '100', '108', '101', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(4, 'Dubai', 'UAE', 25.2048, 55.2708, 'A futuristic city of skyscrapers, luxury shopping, and desert safaris.', 'November to March', 'AED (UAE Dirham)', 'Arabic, English', '999', '998', '997', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(5, 'Singapore', 'Singapore', 1.3521, 103.8198, 'A global financial center with a tropical climate and diverse population.', 'February to April', 'SGD (Singapore Dollar)', 'English, Malay, Mandarin, Tamil', '999', '995', '995', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(6, 'Tokyo', 'Japan', 35.6762, 139.6503, 'A bustling metropolis mixing the ultramodern and the traditional.', 'March to May and September to November', 'JPY (Japanese Yen)', 'Japanese', '110', '119', '119', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(7, 'London', 'United Kingdom', 51.5074, -0.1278, 'The capital of England and the UK, a 21st-century city with history stretching back to Roman times.', 'May to August', 'GBP (British Pound)', 'English', '999 or 112', '999 or 112', '999 or 112', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(8, 'New York', 'USA', 40.7128, -74.0060, 'The most populous city in the US, known for its iconic skyline and diverse culture.', 'April to June and September to November', 'USD (US Dollar)', 'English', '911', '911', '911', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(9, 'Paris', 'France', 48.8566, 2.3522, 'France''s capital, a major European city and a global center for art, fashion, gastronomy and culture.', 'April to June and October to early November', 'EUR (Euro)', 'French', '17', '15', '18', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(10, 'Sydney', 'Australia', -33.8688, 151.2093, 'Capital of New South Wales and one of Australia''s largest cities, best known for its harbourfront Opera House.', 'September to November and March to May', 'AUD (Australian Dollar)', 'English', '000', '000', '000', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (id) DO NOTHING;

-- Risk Data Seed (1-to-1 with Destinations)
INSERT INTO risk_data (destination_id, security_score, crime_score, weather_score, health_score, transport_score, political_score, created_at, updated_at) VALUES
(1, 68, 54, 31, 43, 59, 27, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP), -- Bengaluru
(2, 55, 60, 45, 50, 65, 30, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP), -- Mumbai
(3, 70, 65, 80, 60, 55, 45, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP), -- Delhi
(4, 20, 15, 85, 20, 15, 10, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP), -- Dubai
(5, 10, 15, 30, 10, 10, 5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP), -- Singapore
(6, 15, 10, 60, 15, 10, 5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP), -- Tokyo
(7, 30, 45, 40, 20, 25, 25, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP), -- London
(8, 35, 55, 50, 30, 30, 30, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP), -- New York
(9, 45, 50, 35, 25, 40, 65, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP), -- Paris
(10, 20, 25, 30, 15, 20, 10, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP) -- Sydney
ON CONFLICT (destination_id) DO NOTHING; -- Sydney
