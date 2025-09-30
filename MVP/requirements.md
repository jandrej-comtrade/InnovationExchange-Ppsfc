# Protection & Prosperity Financial Services (PPFS)  
## Digital Client Onboarding System – Detailed Requirements Document  

---

### 1. Project Overview  

Protection & Prosperity Financial Services (PPFS) requires a secure, cloud-native **Minimum Viable Product (MVP)** for **digital client onboarding** targeting **retail clients** (individual and joint). The system must replace the existing paper-based, multi-form fact-find process with a guided, ≤45-minute digital workflow. Key objectives include:  

- Enabling **single-source data entry** (data entered once is reused across forms, reports, and consents)  
- Automating document ingestion via **AI-powered OCR** for life/illness policies, pension statements, and investment schedules  
- Performing **real-time financial needs analysis** (life cover gap, income protection need, retirement shortfall) using PPFS house views  
- Embedding **KYC/AML compliance** through digital identity verification (ID + proof of address + liveness check)  
- Supporting **e-signature workflows** for Terms of Business, Consent, Letter of Authority, and Client Declaration  
- Generating a **personalized, branded PDF client report** titled “Your Financial Needs Analysis – [Client Name(s)]”  
- Providing **role-based access control**, GDPR-compliant data handling, and immutable audit logging  
- Enabling **bi-directional CRM synchronization** with the Broker Information System (BIS)  

The MVP is scoped exclusively to **individual and joint retail onboarding**; corporate/B2B onboarding and advanced advisory features are out of scope.

---

### 2. Functional Requirements  

#### 2.1 Digital Client Intake  
- Guided, section-by-section questionnaire mirroring `Factfind-2-clients.pdf`  
- Dynamic field logic (show/hide based on client type, employment status, etc.)  
- Auto-save every 60 seconds; 30-minute inactivity timeout; 90-day session retention  
- Estimated completion time ≤45 minutes  

#### 2.2 Single Source of Truth  
- Central **Client Profile** entity storing: name, DOB, address, PPS number, contact details, tax residency, smoker status, health status  
- All downstream components (forms, reports, consents) reference this profile  
- Real-time propagation of data changes across the system  

#### 2.3 Electronic Signatures  
- Integrated via DocuSign or GDPR-compliant alternative  
- Required for:  
  - Terms of Business  
  - Consent to Contact & Data Processing  
  - Letter of Authority (for policy verification)  
  - Client Declaration (accuracy attestation)  

#### 2.4 OCR Document Processing  
- Accepts PDF/image uploads of:  
  - Life/illness insurance policies  
  - Pension statements  
  - Investment schedules  
- Extracts structured fields: insurer, policy number, sum insured, premium, term, maturity date  
- Admins can review and correct OCR output before finalization (human-in-the-loop)  

#### 2.5 Real-Time Needs Analysis Engine  
- Replicates PPFS Excel-based logic in code (Python/TypeScript)  
- Calculates:  
  - Life/illness protection gap (vs. debts, dependents, goals)  
  - Income replacement need  
  - Retirement shortfall  
- Uses configurable **house view assumptions** (e.g., inflation rate, investment returns)  
- Recalculates instantly upon any relevant data change  

#### 2.6 Personalized Client Report  
- Auto-generated PDF titled “Your Financial Needs Analysis – [Client Name(s)]”  
- Includes:  
  - Household financial snapshot  
  - Visual charts (assets vs. liabilities, income vs. expenses)  
  - €-valued gap statements  
  - Plain-language, non-binding next steps  
- Branded, printable, jargon-free  

#### 2.7 Recommendations Workflow  
- System suggests preliminary product types (e.g., “Level Term Life: €500k, 25 yrs”)  
- Advisor can accept, edit, add narrative, or share draft with client  
- Full audit trail of all changes  

#### 2.8 KYC/AML Compliance  
- Client uploads: government-issued ID + proof of address (<3 months old)  
- Verified via IDV API (Onfido/Jumio/Trulioo) with liveness check  
- Risk-based triggers:  
  - High net worth → Source of funds declaration  
  - Non-EU residency → Enhanced due diligence  
- KYC status visible to advisor: *Pending / Verified / Escalated*  

#### 2.9 Joint Client Support  
- Onboarding initiated as Individual or Joint  
- Single session with tabs: *Client A / Client B / Household*  
- Shared sections: Goals, Dependents, Joint Assets/Liabilities  
- Separate sections: Employment, Personal Income, Health  
- Needs analysis computed at household level  

#### 2.10 CRM Integration  
- Bi-directional sync with Broker Information System (BIS) via REST/webhooks  
- New prospect → Create CRM record  
- Existing client → Pre-fill known fields  
- Sync triggers:  
  - On session start (pre-fill)  
  - On e-signature completion (final record push)  

#### 2.11 Analytics & Tracking  
- **Advisor Dashboard**:  
  - Pipeline view (Invited → In Progress → Awaiting Signature → Complete)  
  - Real-time alerts (e.g., “Client completed onboarding”)  
- **Management Dashboard**:  
  - Completion rate, average time, drop-off points  
  - AML verification success rate  
  - Advisor time saved per client  

---

### 3. Non-Functional Requirements  

| Category        | Requirement |
|-----------------|-------------|
| **Security**    | - GDPR-compliant data handling<br>- Data stored exclusively in EU (AWS eu-west-1 or Azure Ireland)<br>- Encryption: TLS 1.3+ (in transit), AES-256 (at rest)<br>- Role-Based Access Control (RBAC)<br>- Multi-Factor Authentication (MFA) for all staff |
| **Performance** | - Page load <2 seconds<br>- OCR processing <15 seconds per document<br>- Needs analysis computation <5 seconds |
| **Availability**| - 99.5% uptime during business hours<br>- Daily encrypted backups with 30-day retention<br>- Recovery Point Objective (RPO) ≤1 hour<br>- Recovery Time Objective (RTO) ≤4 hours |
| **Usability**   | - WCAG 2.1 AA compliant<br>- Mobile-responsive (Progressive Web App acceptable)<br>- Language: English (Ireland) |
| **Auditability**| - Immutable audit log capturing: user, field changed, old/new value, timestamp, context<br>- 7-year log retention for Central Bank compliance |

---

### 4. Dependencies and Constraints  

#### Integrations (Required)  
- **OCR Engine**: Google Document AI or Azure Form Recognizer  
- **IDV/KYC Provider**: Onfido, Jumio, or Trulioo (must support liveness check)  
- **E-Signature**: DocuSign or Adobe Sign (GDPR-compliant)  
- **CRM**: Broker Information System (BIS) via REST API/webhooks  
- **Authentication**: Auth0 or AWS Cognito (OAuth 2.0 + MFA)  

#### Technical Constraints  
- All third-party vendors must provide:  
  - GDPR-compliant Data Processing Agreements (DPAs)  
  - ISO 27001 or SOC 2 certification  
  - EU data residency guarantees  
- Cloud infrastructure must be hosted in **EU only** (AWS eu-west-1 or Azure Ireland)  
- Database: PostgreSQL with row-level security  

#### Out-of-Scope Limitations (MVP)  
- No corporate/B2B onboarding  
- No PEP/sanctions screening  
- No mobile native app (PWA acceptable)  
- No multi-language support  
- No integration with external planning tools (e.g., Voyant)  
- No dynamic risk profiling or behavioral AI  
- No interactive client dashboard or scenario modeling  

---  
*Document based exclusively on the provided MVP specification (Version 1.1, April 2025).*