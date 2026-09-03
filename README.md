# 🛡️ Smart Travel Risk Analyzer

An enterprise-grade **Smart Travel Risk Intelligence & Security System** that dynamically evaluates travel destinations using multi-vector risk matrices, live weather feeds, diplomatic advisories, and natural disaster indicators.

---

## 🌟 Key Features

- **🌐 Multi-Vector Risk Engine**: Calculates composite risk scores (0–100) using 6 weighted risk vectors:
  - 🛡️ **Security & Safety** (25%)
  - 🚨 **Crime Rate** (20%)
  - 🌤️ **Weather & Severe Climate** (15%)
  - 🏥 **Health & Medical Care** (15%)
  - 🚆 **Transit & Infrastructure** (15%)
  - 🏛️ **Political Stability** (10%)
- **⚡ Live External Intelligence Integration**: Integrates real-time external feeds combining OpenWeatherMap live climate alerts, Diplomatic Travel Advisory warning levels (1–4), and GDACS (Global Disaster Alert & Coordination System) natural hazard data.
- **🎛️ Interactive Risk Simulator**: Dynamic slider-driven risk testing tool allowing travelers to simulate scenarios and inspect real-time threat impact.
- **📊 Admin Control & Operations Dashboard**: Full administrative portal for managing destinations, tuning vector weights, diagnosing live data stream latencies, and inspecting paginated audit logs.
- **⚡ High Performance & Optimized Database**: Features JPA database indexes (`destination_id`, `created_at`, `risk_level`, composite indexes) and Spring Data JPA `Pageable` pagination for ultra-fast response times (<10ms).

---

## 🏗️ System Architecture

```mermaid
graph TD
    User([ Traveler / User ]) -->|React 19 + Vite Frontend| FE[ Frontend Client - Port 5173 ]
    Admin([ Security Admin ]) -->|Admin Dashboard| FE
    
    FE -->|REST API Requests| BE[ Spring Boot Backend - Port 8081 ]
    
    subgraph Backend Architecture
        BE -->|Controller Layer| AC[ AnalysisController / AdminController ]
        AC -->|Service Layer| RS[ RiskAnalysisService ]
        RS -->|External Intelligence| EIS[ ExternalIntelligenceService ]
        EIS -.->|Live Feeds| EXT[ OpenWeatherMap / Diplomatic / GDACS APIs ]
        RS -->|Data Access Layer| DB[( H2 / PostgreSQL Database )]
    end
```

---

## 🛠️ Technology Stack

### **Backend**
- **Framework**: Java 17+, Spring Boot 4.x
- **Database**: H2 In-Memory DB (Development) / PostgreSQL (Production)
- **ORM & Data Access**: Spring Data JPA, Hibernate 7.x
- **Security**: Spring Security, BCrypt Password Encoding
- **Build System**: Apache Maven (`mvnw`)

### **Frontend**
- **Framework**: React 19, Vite
- **Styling**: Tailwind CSS v4, Lucide React Icons
- **Data Visualization**: Recharts (Risk radar & vector charts)
- **HTTP Client**: Axios

---

## 🚀 Getting Started

### Prerequisites
- **Java Development Kit (JDK)**: 17 or higher
- **Node.js**: v18.0 or higher
- **npm**: v9.0 or higher

---

### 1. Running the Backend (Spring Boot)

```bash
# Navigate to the backend directory
cd smart-travel-risk-analyzer/backend

# Compile and start the Spring Boot application (Server runs on http://localhost:8081)
./mvnw spring-boot:run
```

*Note: On Windows, use `.\mvnw.cmd spring-boot:run`.*

- **API Base URL**: `http://localhost:8081/api`
- **H2 Database Console**: `http://localhost:8081/h2-console` (JDBC URL: `jdbc:h2:mem:smartrisk`, User: `sa`, Password: *blank*)

---

### 2. Running the Frontend (React + Vite)

```bash
# Navigate to the frontend directory
cd smart-travel-risk-analyzer/frontend

# Install dependencies (if not already installed)
npm install

# Start the Vite development server (Application runs on http://localhost:5173)
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📑 API Endpoints Reference

### 🔓 Public Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/destinations` | List all available travel destinations |
| `GET` | `/api/destinations/{id}` | Get detailed risk profile for a destination |
| `POST` | `/api/analyze` | Generate dynamic trip risk analysis report |
| `GET` | `/api/analyses/{id}` | Retrieve specific analysis report by ID |
| `GET` | `/api/history?page=0&size=10` | Retrieve paginated public travel analysis history |

### 🔒 Admin Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/admin/login` | Administrator authentication |
| `GET` | `/api/admin/dashboard` | Get high-level database metrics & statistics |
| `GET` | `/api/admin/analyses?page=0&size=10` | Retrieve paginated audit logs for travel analyses |
| `POST` | `/api/admin/destinations` | Create a new destination entry |
| `PUT` | `/api/admin/destinations/{id}` | Update existing destination baseline risk scores |
| `DELETE`| `/api/admin/destinations/{id}` | Remove a destination record |

---

## 🗄️ Database Query Optimization & Indexing

The project utilizes Spring Data JPA indexing annotations on the `travel_analyses` table to maintain sub-10ms query execution as analytical history scales:

- `idx_travel_analysis_dest_id`: Index on `destination_id`
- `idx_travel_analysis_created_at`: Index on `created_at` timestamp
- `idx_travel_analysis_risk_level`: Index on `risk_level` classification
- `idx_travel_analysis_composite`: Composite index on `(destination_id, created_at)`

All history endpoints leverage **Spring Data `Pageable` Pagination** (`Page<TravelAnalysis>`) to prevent memory bottlenecks.

---

## 📜 License

This project is licensed under the MIT License - see the `LICENSE` file for details.
