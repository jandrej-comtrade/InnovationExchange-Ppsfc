# Product Requirements Document (PRD)  
## Protection & Prosperity Financial Services (PPFS) – Digital Client Onboarding System (MVP)

---

### 1. Introduction  

This PRD defines the **Minimum Viable Product (MVP)** for PPFS’s **Digital Client Onboarding System**, scoped exclusively to **retail clients** (individual and joint). The goal is to replace the legacy paper-based, multi-form fact-find process with a secure, cloud-native, ≤45-minute digital workflow that:  

- Eliminates redundant data entry via a **single source of truth**  
- Automates ingestion of life/illness policies, pension statements, and investment schedules using **AI-powered OCR**  
- Performs **real-time financial needs analysis** (life cover gap, income protection need, retirement shortfall) using PPFS house views  
- Embeds **KYC/AML compliance** through digital ID + proof of address + liveness verification  
- Supports **e-signature workflows** for four core documents  
- Generates a **branded, personalized PDF client report**  
- Synchronizes bi-directionally with the **Broker Information System (BIS) CRM**  

This MVP **excludes** corporate/B2B onboarding, PEP screening, dynamic risk profiling, mobile native apps, multi-language support, and integrations with external planning tools.

---

### 2. Product Specifications  

#### 2.1 Digital Fact-Find Questionnaire  
- **Structure**: Section-by-section guided flow mirroring `Factfind-2-clients.pdf`  
- **Sections**: Personal Details, Dependents, Employment, Income, Expenses, Assets, Liabilities, Protection, Pensions, Goals, Estate Planning  
- **Logic**: Dynamic field visibility based on client type (individual/joint), employment status, etc.  
- **Session Management**:  
  - Auto-save every 60 seconds  
  - 30-minute inactivity timeout  
  - 90-day session retention  

#### 2.2 Single Source of Truth (Client Profile)  
- **Core Entity**: `CLIENT_PROFILE` stores:  
  - Name, DOB, PPS number, address, Eircode  
  - Contact (email, mobile)  
  - Tax residency, smoker status, health status  
- **Data Reuse**: All downstream components (forms, reports, consents) reference this profile  
- **Propagation**: Real-time updates across UI and backend on any change  

#### 2.3 E-Signature Workflow  
- **Integration**: DocuSign or GDPR-compliant alternative (e.g., Adobe Sign)  
- **Required Documents**:  
  1. Terms of Business  
  2. Consent to Contact & Data Processing  
  3. Letter of Authority (for policy verification)  
  4. Client Declaration (accuracy attestation)  
- **Trigger**: Initiated after fact-find completion and KYC verification  

#### 2.4 OCR Document Processing  
- **Accepted Inputs**: PDF/image uploads of:  
  - Life/illness insurance policies  
  - Pension statements  
  - Investment schedules  
- **Extracted Fields**: Insurer, policy number, sum insured, premium, term, maturity date  
- **Validation**: Admins can review/correct extracted data before finalization (human-in-the-loop)  

#### 2.5 Real-Time Needs Analysis Engine  
- **Logic Source**: Replicate PPFS Excel-based calculations in code (Python or TypeScript)  
- **Outputs**:  
  - Life/illness protection gap (vs. debts, dependents, goals)  
  - Income replacement need  
  - Retirement shortfall  
- **Assumptions**: Configurable “house views” (e.g., inflation rate, investment return)  
- **Recalculation**: Triggered instantly on any relevant data change  

#### 2.6 Personalized Client Report  
- **Format**: Auto-generated PDF titled “Your Financial Needs Analysis – [Client Name(s)]”  
- **Content**:  
  - Household financial snapshot  
  - Visual charts: assets vs. liabilities, income vs. expenses  
  - €-valued gap statements  
  - Plain-language, non-binding next steps  
- **Branding**: PPFS logo, colors, and typography; printable and jargon-free  

#### 2.7 Recommendations Workflow  
- **System Suggestion**: Preliminary product types (e.g., “Level Term Life: €500k, 25 yrs”)  
- **Advisor Actions**: Accept, edit, add narrative, or share draft with client  
- **Audit Trail**: Log all changes with user, timestamp, and context  

#### 2.8 KYC/AML Compliance  
- **Client Uploads**:  
  - Government-issued ID  
  - Proof of address (<3 months old)  
- **Verification**: Via IDV API (Onfido/Jumio/Trulioo) with liveness check  
- **Risk Triggers**:  
  - High net worth → Source of funds declaration  
  - Non-EU residency → Enhanced due diligence  
- **Status Display**: *Pending / Verified / Escalated* in advisor UI  

#### 2.9 Joint Client Support  
- **Session Type**: Selected at start (Individual or Joint)  
- **UI Layout**: Tabs for *Client A*, *Client B*, and *Household*  
- **Data Segregation**:  
  - Shared: Goals, Dependents, Joint Assets/Liabilities  
  - Individual: Employment, Personal Income, Health  
- **Analysis**: Runs at household level  

#### 2.10 CRM Integration (BIS)  
- **Protocol**: REST API or webhooks  
- **Sync Logic**:  
  - **On Start**: Pre-fill known fields for existing clients  
  - **On E-Signature**: Push complete client record to CRM  
- **Data Mapping**: `crm_id` field in `CLIENT` entity links to BIS  

#### 2.11 Analytics & Dashboards  
- **Advisor Dashboard**:  
  - Pipeline stages: *Invited → In Progress → Awaiting Signature → Complete*  
  - Real-time alerts (e.g., “Client completed onboarding”)  
- **Management Dashboard**:  
  - Completion rate, average time, drop-off points  
  - AML verification success rate  
  - Advisor time saved per client  

---

### 3. User Experience  

#### 3.1 Client Journey (Individual or Joint)  
1. **Invitation**: Receives secure link from advisor  
2. **Onboarding Start**: Selects *Individual* or *Joint*; if joint, invites spouse  
3. **Fact-Find**: Completes guided sections; system auto-saves every 60s  
4. **Document Upload**:  
   - Submits ID + proof of address → triggers IDV/liveness check  
   - Uploads policy/pension docs → triggers OCR  
5. **Review**: Views extracted data; requests corrections if needed (via advisor/admin)  
6. **Needs Analysis**: Sees real-time gap calculations and visual charts  
7. **E-Sign**: Signs four required documents in sequence  
8. **Completion**: Downloads branded PDF report  

#### 3.2 Advisor Journey  
1. **Initiate**: Sends onboarding link via system  
2. **Monitor**: Tracks client progress in pipeline view  
3. **Co-Complete**: Optionally fills sections on client’s behalf  
4. **Review**: Validates OCR output, adjusts needs analysis assumptions  
5. **Recommend**: Drafts product suggestions; shares with client  
6. **Alerts**: Notified when client completes onboarding or signs  

#### 3.3 Admin/Compliance Journey  
- **Admin**: Corrects OCR data, resends e-sign requests, monitors pipeline  
- **Compliance Officer**: Reviews flagged clients, overrides KYC status, audits logs  

#### 3.4 Accessibility & Responsiveness  
- **Device Support**: Mobile-responsive PWA (no native app required)  
- **Standards**: WCAG 2.1 AA compliant  
- **Language**: English (Ireland) only  

---

### 4. Implementation Requirements  

#### 4.1 Technology Stack  
| Component | Required Technology |
|----------|---------------------|
| Frontend | React (TypeScript), Formik/Yup, Material UI |
| Backend | Node.js (NestJS) **or** Python (FastAPI) |
| Database | PostgreSQL (EU-hosted) with row-level security |
| OCR | Google Document AI **or** Azure Form Recognizer |
| IDV/KYC | Onfido, Jumio, **or** Trulioo (must support liveness) |
| E-Signature | DocuSign **or** Adobe Sign (GDPR-compliant) |
| Reporting | Puppeteer (Node) **or** WeasyPrint (Python) |
| Auth | Auth0 **or** AWS Cognito (OAuth 2.0 + MFA) |
| Cloud | AWS eu-west-1 **or** Azure Ireland |
| Monitoring | Datadog / Sentry |

#### 4.2 Data Model (Key Entities)  
Implement the following core tables (see Section 7 of source spec for full schema):  
- `CLIENT` (client_id, crm_id, client_type, status)  
- `CLIENT_PROFILE` (linked to CLIENT; includes PPS, DOB, contact)  
- `KYC_VERIFICATION` (ID/proof URLs, verified flag, risk level)  
- `DOCUMENT_UPLOAD` (file_url, doc_type, ocr_extracted_data JSON)  
- `NEEDS_ANALYSIS` (life_cover_gap, retirement_shortfall, generated_at)  
- `GOAL`, `EMPLOYMENT`, `INCOME`, `ASSET`, `LIABILITY`, `PROTECTION_POLICY`, `PENSION_SCHEME`  

#### 4.3 Integration Contracts  
- **CRM (BIS)**:  
  - Endpoint: `POST /clients` (create), `PATCH /clients/{id}` (update)  
  - Auth: API key or OAuth 2.0  
  - Payload: JSON matching BIS field mapping  
- **IDV Provider**:  
  - Must return: verification status, liveness result, risk score  
- **OCR Engine**:  
  - Must return structured JSON with insurer, policy number, sum insured, etc.  

#### 4.4 Security & Compliance  
- **Data Residency**: All data stored and processed in EU (AWS eu-west-1 or Azure Ireland)  
- **Encryption**:  
  - In transit: TLS 1.3+  
  - At rest: AES-256  
- **Access Control**: RBAC with MFA for all staff roles  
- **Audit Logging**: Immutable log of all field changes (user, field, old/new value, timestamp, context); retained 7 years  
- **Vendor Requirements**: All third parties must provide GDPR-compliant DPA, ISO 27001 or SOC 2, and EU data residency  

#### 4.5 Performance Targets  
- Page load: <2 seconds  
- OCR processing: <15 seconds per document  
- Needs analysis recalculation: <5 seconds  
- System uptime: 99.5% during business hours  

#### 4.6 Out-of-Scope (Do Not Implement)  
- Corporate/B2B onboarding  
- PEP/sanctions screening  
- Multi-language support  
- Native mobile apps  
- Integration with Voyant or other external planning tools  
- Scenario modeling or interactive dashboards for clients  

---  
*PRD based exclusively on “Comprehensive MVP Merged_VB_JA_.md” (Version 1.1, April 2025).*