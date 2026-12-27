# EquipFlow — Equipment Rental & Operations Management System

EquipFlow is a full-stack equipment rental, certified operator dispatch, maintenance, usage logging, and deployment tracking platform built with **Spring Boot**, **Spring Security (JWT)**, **MySQL**, and **React (Vite + Tailwind CSS)**.

## Problem Statement

Heavy equipment rental teams often track inventory availability, booking approvals, operator assignments, maintenance schedules, and operating expenses across disconnected spreadsheets. EquipFlow centralizes these workflows into one role-based system for operations administrators and rental customers, with public tracking codes for live deployment status checks.

## Features

- **Role-Based JWT Authentication:** Stateless login and customer self-registration using BCrypt password hashing and JJWT (`ADMIN` and `CUSTOMER` roles).
- **Customer Portal:** Submit equipment rental requests, view personal bookings, dashboard stats, and per-booking tracking timelines.
- **Equipment Inventory (Admin):** Full CRUD and status management (`AVAILABLE`, `DEPLOYED`, `MAINTENANCE`, etc.).
- **Operator Directory (Admin):** Manage certified operators, license info, and availability statuses.
- **Booking Pipeline & Dispatch (Admin):** Review/filter bookings, update statuses, assign equipment + operators to bookings, and complete active assignments.
- **Maintenance Scheduling (Admin):** Schedule maintenance records, track cost, mark work completed, and delete entries.
- **Usage Logs & Analytics (Admin):** Record equipment usage metrics and view dashboard statistics and operational expense analytics.
- **Public Deployment Tracking:** Lookup deployment timeline milestones by tracking code without logging in (`/api/tracking/{trackingCode}`).

## Tech Stack

- **Backend:** Java 21, Spring Boot 3.3.5, Spring Web, Spring Data JPA, Spring Security, Spring Validation, JJWT 0.12.5, Maven Wrapper (`mvnw`)
- **Database:** MySQL 8.0 (H2 runtime dependency also included for optional standalone/fallback usage)
- **Frontend:** React 18, Vite 5, React Router 6, Tailwind CSS 3, Axios, Lucide Icons

## Architecture

```mermaid
flowchart LR
    Client["React SPA (Vite + Tailwind, :5173)"] -->|"REST API + JWT Bearer"| Proxy["Vite Dev Proxy /api"]
    Proxy --> Security["Spring Security + JwtAuthenticationFilter"]
    Security --> Controllers["REST Controllers (Auth, Admin, Customer, Tracking)"]
    Controllers --> Services["Service Layer (Business Logic)"]
    Services --> Repos["Spring Data JPA Repositories"]
    Repos --> DB[("MySQL 8.0 (equipflow_db)")]
```

## Environment Variables

Copy `.env.example` values into your shell or IDE run configuration before starting the backend. **Never commit real credentials or `.env` files.**

| Variable | Description | Default |
| :--- | :--- | :--- |
| `SPRING_DATASOURCE_URL` | JDBC URL for MySQL | `jdbc:mysql://localhost:3306/equipflow_db?...` |
| `SPRING_DATASOURCE_USERNAME` | MySQL username | `root` |
| `SPRING_DATASOURCE_PASSWORD` | MySQL password (**required**) | *(none)* |
| `EQUIPFLOW_JWT_SECRET` | HMAC-SHA256 secret, minimum 32 bytes (**required**) | *(none)* |
| `EQUIPFLOW_JWT_EXPIRATION_MS` | Token lifetime in ms | `86400000` (24h) |
| `CORS_ALLOWED_ORIGINS` | Comma-separated allowed origins | `http://localhost:5173,http://127.0.0.1:5173` |
| `EQUIPFLOW_SEED_ENABLED` | Enable sample seed data on empty DB | `false` |
| `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` | Seeded admin credentials (only if seeding enabled) | `admin@equipflow.com` / *(empty)* |
| `SEED_CUSTOMER_EMAIL` / `SEED_CUSTOMER_PASSWORD` | Seeded customer credentials (only if seeding enabled) | `customer@equipflow.com` / *(empty)* |

## Local Setup

### Prerequisites
- Java 21 LTS
- MySQL 8.0 running locally (the JDBC URL creates `equipflow_db` automatically if it does not exist)
- Node.js 18+ and npm

### 1. Start the Backend (port `8082`)

On PowerShell (Windows):

```powershell
cd backend
$env:SPRING_DATASOURCE_USERNAME = "your_mysql_user"
$env:SPRING_DATASOURCE_PASSWORD = "your_mysql_password"
$env:EQUIPFLOW_JWT_SECRET = "replace-with-a-random-32-plus-character-secret"
# Optional: seed sample data on first run against an empty database
$env:EQUIPFLOW_SEED_ENABLED = "true"
$env:SEED_ADMIN_PASSWORD = "ChooseAStrongAdminPassword!"
$env:SEED_CUSTOMER_PASSWORD = "ChooseAStrongCustomerPassword!"

.\mvnw.cmd spring-boot:run
```

On macOS / Linux:

```bash
cd backend
export SPRING_DATASOURCE_USERNAME="your_mysql_user"
export SPRING_DATASOURCE_PASSWORD="your_mysql_password"
export EQUIPFLOW_JWT_SECRET="replace-with-a-random-32-plus-character-secret"
./mvnw spring-boot:run
```

### 2. Start the Frontend (port `5173`)

```bash
cd frontend
npm install
npm run dev
```

The Vite dev server proxies `/api` requests to `http://localhost:8082`.

## API Reference

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new `CUSTOMER` account |
| `POST` | `/api/auth/login` | Public | Authenticate and receive a JWT |
| `GET` | `/api/auth/me` | Authenticated | Return current authenticated user |

### Public Tracking (`/api/tracking`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/tracking/{trackingCode}` | Public | Lookup booking deployment timeline |

### Customer Portal (`/api/customer` — `ROLE_CUSTOMER`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/customer/dashboard` | Customer dashboard summary stats |
| `GET` | `/api/customer/bookings` | List customer bookings |
| `POST` | `/api/customer/bookings` | Create a new rental booking |
| `GET` | `/api/customer/bookings/{id}` | Get booking details |
| `GET` | `/api/customer/bookings/{id}/timeline` | Get tracking events for a booking |

### Admin Operations (`/api/admin` — `ROLE_ADMIN`)
| Area | Endpoints |
| :--- | :--- |
| **Users** | `GET /api/admin/users` |
| **Equipment** | `GET`, `POST /api/admin/equipment` · `GET`, `PUT`, `DELETE /api/admin/equipment/{id}` · `PATCH /api/admin/equipment/{id}/status` |
| **Operators** | `GET`, `POST /api/admin/operators` · `GET`, `PUT`, `DELETE /api/admin/operators/{id}` · `PATCH /api/admin/operators/{id}/status` |
| **Bookings** | `GET /api/admin/bookings` · `GET`, `DELETE /api/admin/bookings/{id}` · `PATCH /api/admin/bookings/{id}/status` · `GET /api/admin/bookings/{id}/timeline` |
| **Assignments** | `GET`, `POST /api/admin/assignments` · `GET /api/admin/assignments/active` · `POST /api/admin/assignments/{id}/complete` |
| **Maintenance** | `GET`, `POST /api/admin/maintenance` · `POST /api/admin/maintenance/{id}/complete` · `DELETE /api/admin/maintenance/{id}` |
| **Usage Logs** | `GET`, `POST /api/admin/usage` · `GET /api/admin/usage/equipment/{equipmentId}` · `DELETE /api/admin/usage/{id}` |
| **Analytics** | `GET /api/admin/analytics/dashboard` · `GET /api/admin/analytics/expenses` |

## Screenshots

### Login & Registration
![EquipFlow Login Page](docs/screenshots/login-page.png)

### Public Live Deployment Tracking
![EquipFlow Live Deployment Tracking](docs/screenshots/tracking-page.png)

*(Authenticated Admin Dashboard and Customer Portal screenshots can be added under `docs/screenshots/` after starting the backend with local MySQL credentials.)*

## Current Status & Planned Improvements

- Backend and frontend compile cleanly (`mvnw test-compile` and `vite build`).
- Automated JUnit/Mockito unit and integration tests are not yet added to this repository (planned next step).
- Interactive OpenAPI/Swagger documentation is planned for a future update.

## Security Notes

All database credentials, JWT signing secrets, and optional demo seed passwords are read from environment variables with no hardcoded fallbacks in source code.
