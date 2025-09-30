# Technology Recommendations  
## PPFS Digital Client Onboarding System (MVP)  

Based on the detailed MVP specification (Version 1.1, April 2025), the following technology stack is recommended to deliver a secure, compliant, scalable, and maintainable solution aligned with PPFS’s functional, non-functional, and regulatory requirements.

---

### 1. Frontend Technologies  

**Recommended Stack**:  
- **Framework**: React 18 (with TypeScript)  
- **State Management**: React Context + `useReducer` (or Zustand for simplicity)  
- **Form Handling**: Formik + Yup for validation  
- **UI Library**: Material UI (MUI) with custom PPFS theme  
- **Responsive Design**: CSS Grid + Flexbox; mobile-first PWA  
- **PDF Generation Preview**: React PDF (for in-browser preview), final output via backend  

**Justification**:  
- React + TypeScript provides strong typing, component reusability, and a mature ecosystem—critical for a complex, multi-step form with dynamic logic.  
- Formik/Yup is battle-tested for large, nested forms with conditional fields (e.g., joint vs. individual flows).  
- MUI offers WCAG 2.1 AA–compliant components out of the box and supports theming to match PPFS branding.  
- A PWA meets the MVP’s “mobile-responsive” requirement without the overhead of native app development.  
- Keeping logic minimal on the client (e.g., no needs analysis in-browser) ensures security and consistency with backend calculations.

---

### 2. Backend Technologies  

**Recommended Stack**:  
- **Runtime**: Node.js 20 LTS  
- **Framework**: NestJS (TypeScript)  
- **OCR Integration**: Google Document AI (preferred) or Azure Form Recognizer SDK  
- **IDV/KYC**: Onfido SDK (REST API + webhook verification)  
- **E-Signature**: DocuSign eSignature API  
- **Needs Analysis Engine**: Custom module in TypeScript (mirroring PPFS Excel logic)  
- **PDF Report Generation**: Puppeteer (headless Chrome)  
- **Auth & Identity**: Auth0 (with MFA and RBAC rules)  
- **Monitoring**: Sentry (error tracking) + Datadog (performance/logs)  

**Justification**:  
- **NestJS** provides a structured, modular architecture with built-in support for dependency injection, validation, and OpenAPI—ideal for auditability and long-term maintainability.  
- **Google Document AI** offers high accuracy for insurance/pension documents and supports EU data residency (via `eu` region).  
- **Onfido** is widely used in EU financial services, supports liveness checks, and provides clear webhook-based verification status.  
- **DocuSign** is GDPR-compliant and supports embedded signing flows required for the four consent documents.  
- **Puppeteer** reliably generates branded, print-ready PDFs from HTML templates with charts (via Chart.js rendered server-side).  
- **Auth0** simplifies GDPR-compliant authentication, MFA enforcement, and role-based access control (RBAC) without building identity logic in-house.  

> *Note: A Python/FastAPI alternative is viable if the team has stronger Python expertise, but TypeScript full-stack (NestJS + React) reduces context switching and improves type safety across layers.*

---

### 3. Database  

**Recommended Choice**:  
- **Primary Database**: PostgreSQL 15 (hosted on AWS RDS or Azure Database for PostgreSQL)  
- **Security Features**: Row-Level Security (RLS), column-level encryption for PPS numbers  
- **Extensions**: `pgcrypto` for sensitive fields, `uuid-ossp` for client IDs  

**Justification**:  
- PostgreSQL is ACID-compliant, supports complex relational data (as defined in the ERD), and handles JSON fields for `ocr_extracted_data`.  
- **Row-Level Security (RLS)** enforces data isolation by advisor/client—critical for multi-tenant advisor access.  
- Native support for UUIDs, JSONB, and time zones aligns with the data model (e.g., `client_id`, `ocr_extracted_data`, `created_at`).  
- Fully supported on both AWS (`eu-west-1`) and Azure (`Ireland`), satisfying the EU data residency requirement.  
- Mature tooling for backups, point-in-time recovery, and encryption at rest (AES-256).

---

### 4. Infrastructure  

**Recommended Stack**:  
- **Cloud Provider**: AWS (eu-west-1)  
- **Compute**: AWS ECS Fargate (containerized NestJS + Puppeteer)  
- **Frontend Hosting**: Amazon S3 + CloudFront (with HTTPS, WAF, and DDoS protection)  
- **Database**: Amazon RDS for PostgreSQL (with Multi-AZ, automated backups)  
- **Secrets Management**: AWS Secrets Manager  
- **CI/CD**: GitHub Actions or AWS CodePipeline  
- **Compliance**: AWS Artifact for GDPR/SOC 2 reports  

**Justification**:  
- **AWS eu-west-1** is explicitly allowed in the spec and offers the broadest compliance certifications (GDPR, ISO 27001, SOC 2).  
- **ECS Fargate** eliminates VM management overhead while supporting containerized microservices (e.g., OCR processor, report generator).  
- **S3 + CloudFront** provides globally performant, secure static hosting for the React PWA with <2s load times.  
- **RDS Multi-AZ** ensures 99.5% uptime and RTO <4 hours; automated daily backups meet 30-day retention.  
- **Secrets Manager** securely stores API keys (DocuSign, Onfido, BIS CRM) with automatic rotation.  
- This setup avoids vendor lock-in where possible (e.g., PostgreSQL, standard REST APIs) while leveraging AWS’s mature financial services compliance posture.

> **Alternative**: Azure (Ireland region) is equally valid if PPFS has existing Azure commitments. Use Azure App Service (containers), Blob Storage + CDN, and Azure Database for PostgreSQL.

---

### Summary Alignment with MVP Requirements  

| Requirement | Technology Fulfillment |
|-----------|------------------------|
| EU Data Residency | AWS eu-west-1 / Azure Ireland |
| GDPR Compliance | Auth0 (consent), RDS encryption, DPA-backed vendors |
| ≤45-Min Onboarding | React PWA + NestJS + PostgreSQL (sub-2s UX) |
| OCR Accuracy ≥85% | Google Document AI (trained on financial docs) |
| Real-Time Needs Analysis | TypeScript rules engine (<5s) |
| Immutable Audit Log | PostgreSQL + application-level logging to Datadog |
| RBAC + MFA | Auth0 + NestJS guards |
| CRM Sync (BIS) | REST/webhooks via NestJS service |

This stack balances **developer productivity**, **regulatory compliance**, **performance**, and **long-term extensibility**—laying a solid foundation for Phases 2–4 of the roadmap.
