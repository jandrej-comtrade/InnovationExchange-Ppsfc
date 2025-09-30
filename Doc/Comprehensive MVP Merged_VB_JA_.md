Certainly. Below is a **merged, consolidated, and de-duplicated** version of the two MVP specification documents for **Protection & Prosperity Financial Services (PPFS) Digital Client Onboarding System**. Redundant sections have been harmonized, complementary details preserved, and structure standardized for clarity and completeness.

---

# **Merged MVP Specification: PPFS Digital Client Onboarding System**  
*Prepared by: Senior Business Analyst & Requirements Engineering Specialist*  
*Date: April 2025*  
*Version: 1.1 (Consolidated)*  

---

## **1. Executive Summary**

Protection & Prosperity Financial Services (PPFS) seeks to replace its paper-heavy, multi-form client onboarding process with a secure, AI-enhanced, cloud-native digital platform. This **Minimum Viable Product (MVP)** delivers a **guided, ≤45-minute digital fact-find** for **retail clients** (individual and joint), featuring:

- **Single-source data entry** (enter once, use everywhere)  
- **AI-powered OCR** for policy, pension, and investment documents  
- **Real-time financial needs analysis** (life cover, income protection, retirement)  
- **Built-in KYC/AML compliance** with digital identity verification  
- **E-signature workflows** (DocuSign or equivalent)  
- **Personalized PDF client report**  
- **Role-based access control** and **GDPR-compliant data handling**  
- **Bi-directional CRM sync** with Broker Information System (BIS)

The MVP establishes a **foundation for future phases**, including corporate onboarding, advanced advisory tools, and AI-driven financial wellness.

---

## **2. Core Objectives**

- Replace paper-based fact-find and consent workflows with a guided digital intake  
- Eliminate redundant data entry through a single source of truth  
- Automate document processing via AI-powered OCR  
- Enable real-time financial gap analysis based on PPFS house views  
- Deliver a personalized, branded client report as a tangible output  
- Embed KYC/AML compliance into the onboarding flow  
- Ensure role-based access, full auditability, and secure EU-hosted infrastructure  

---

## **3. MVP Scope**

| **In Scope (MVP)** | **Out of Scope (Post-MVP)** |
|--------------------|-----------------------------|
| Individual & joint client onboarding | Corporate/B2B client onboarding |
| Unified guided questionnaire (mirroring *Factfind-2-clients.pdf*) | Full estate planning or advanced portfolio tools |
| Sections: Personal Details, Dependents, Employment, Income, Expenses, Assets, Liabilities, Protection, Pensions, Goals, Estate Planning | Non-standard document OCR (e.g., trust deeds) |
| Save & resume with auto-save (60s intervals); 90-day session retention | Mobile native app (PWA acceptable in MVP) |
| OCR for life/illness policies, pension statements, investment schedules | PEP/sanctions screening via external APIs |
| Real-time needs analysis: life cover gap, income protection need, retirement shortfall | Dynamic risk profiling or behavioral AI |
| E-signature for: Terms of Business, Consent, Letter of Authority, Client Declaration | Multi-party or complex signing workflows |
| KYC/AML via ID + proof of address + liveness check | Full policy admin system integration |
| Client portal + advisor dashboard (web-responsive) | Interactive client dashboard with scenario modeling |
| CRM sync with Broker Information System (BIS) via REST/webhooks | Two-way sync with external planning tools (e.g., Voyant) |
| PDF report: “Your Financial Needs Analysis – [Client Name(s)]” | Multi-language support |
| Basic analytics: completion rate, drop-off, AML success rate | Predictive lead scoring or NPS integration |
| Cloud-hosted in EU (AWS eu-west-1 / Azure Ireland), GDPR-compliant | On-premise deployment |

---

## **4. User Roles & Permissions**

| **Role** | **Permissions** |
|--------|----------------|
| **Client (Individual or Joint)** | - Complete or print fact-find (with pre-filled data)<br>- Upload ID, proof of address, policy docs<br>- View/save progress<br>- E-sign required documents<br>- Download/view Needs Analysis Report<br>- Invite spouse (joint onboarding) |
| **Advisor** | - Invite client to onboarding<br>- View/edit assigned client data<br>- Co-complete fact-find<br>- Trigger/adjust needs analysis<br>- Draft & share preliminary recommendations<br>- Monitor progress & AML/KYC status<br>- Receive alerts (e.g., “Client completed onboarding”) |
| **Admin / Support Staff** | - Input data from paper forms into digital workflow<br>- Upload/verify client documents<br>- Manually correct OCR-extracted data<br>- Manage/resend e-signature requests<br>- Monitor onboarding pipeline |
| **Compliance Officer** | - Access immutable audit logs<br>- Review flagged high-risk clients<br>- Override AML/KYC status<br>- Ensure adherence to Central Bank Consumer Protection Code |
| **System Admin** | - Manage users, roles, and access<br>- Configure house views & calculator logic<br>- Manage integrations (OCR, IDV, CRM) |

> **Note**: All sensitive data (PPS, ID scans, financials) is encrypted and accessible only to authorized roles with legitimate business need. Joint clients see only shared or individual sections as applicable.

---

## **5. Key Features & Functional Requirements**

### **5.1 Fully Digital Client Intake**
- Guided, section-by-section questionnaire based on *Factfind-2-clients.pdf*  
- Dynamic logic: fields shown/hidden based on client type, employment, etc.  
- Estimated completion: ≤45 minutes (validated via usability testing)  
- Auto-save every 60 seconds; 30-minute inactivity timeout; 90-day session retention  

### **5.2 Single Data Entry, Multiple Uses**
- Central **Client Profile** entity stores: name, DOB, address, PPS, contact, tax residency, smoker/health status  
- All forms, reports, and consents reference this single source  
- Real-time propagation of changes  

### **5.3 Electronic Signatures**
- Integrated via **DocuSign** (or GDPR-compliant alternative)  
- Required for:  
  - Terms of Business  
  - Consent to Contact & Data Processing  
  - Letter of Authority (for policy verification)  
  - Client Declaration (accuracy of info)  

### **5.4 OCR Data Capture**
- Accepts PDF/image uploads of:  
  - Life/illness policies  
  - Pension statements  
  - Investment schedules  
- Extracts: insurer, policy number, sum insured, premium, term, maturity  
- **Human-in-the-loop**: Admins can review/correct before finalization  

### **5.5 Real-Time Needs Analysis Engine**
- Replicates PPFS Excel logic in code (Python/TypeScript)  
- Calculates:  
  - Life/illness protection gap (vs. debts, dependents, goals)  
  - Income replacement need  
  - Retirement shortfall  
- Uses configurable **house view assumptions** (inflation, returns, etc.)  
- Recalculates instantly on data change  

### **5.6 Personalized Client Report**
- Auto-generated PDF: *“Your Financial Needs Analysis – [Client Name(s)]”*  
- Includes:  
  - Household financial snapshot  
  - Visual charts (assets vs. liabilities, income vs. expenses)  
  - Clear €-valued gap statements  
  - Plain-language next steps (non-binding)  
- Branded, printable, jargon-free  

### **5.7 Standardized Recommendations Workflow**
- System suggests preliminary product types (e.g., “Level Term Life: €500k, 25 yrs”)  
- Advisor can accept, edit, add narrative, or share draft with client  
- Full audit trail of all changes  

### **5.8 Compliance & AML Checks**
1. Client uploads: government ID + proof of address (<3 months old)  
2. System validates via **IDV API** (Onfido/Jumio/Trulioo) with liveness check  
3. Risk-based triggers:  
   - High net worth → Source of funds declaration  
   - Non-EU residency → Enhanced due diligence  
4. Status visible to advisor: *Pending / Verified / Escalated*  

### **5.9 Joint Client Support**
- Initiated as **Individual** or **Joint**  
- Single session with tabs: **Client A / Client B / Household**  
- **Shared**: Goals, Dependents, Joint Assets/Liabilities  
- **Separate**: Employment, Personal Income, Health  
- Needs analysis runs at **household level**  

### **5.10 CRM Integration**
- Bi-directional sync with **Broker Information System (BIS)**  
  - New prospect → Create CRM record  
  - Existing client → Pre-fill known fields  
- Sync triggers: on start (pre-fill), on e-signature (complete record)  

### **5.11 Analytics & Tracking**
- **Advisor Dashboard**:  
  - Pipeline view (Invited → In Progress → Awaiting Signature → Complete)  
  - Real-time alerts  
- **Management Dashboard**:  
  - Completion rate, avg. time, drop-off points  
  - AML verification success rate  
  - Advisor time saved  

---

## **6. Non-Functional Requirements**

| **Category** | **Requirements** |
|------------|------------------|
| **Security** | - GDPR-compliant<br>- Data stored exclusively in EU (AWS eu-west-1 / Azure Ireland)<br>- Encryption: TLS 1.3+ (in transit), AES-256 (at rest)<br>- RBAC + MFA for all staff |
| **Performance** | - <2s page load<br>- OCR processing <15s/doc<br>- Needs analysis <5s |
| **Availability** | - 99.5% uptime (business hours)<br>- Daily encrypted backups, 30-day retention<br>- RPO ≤1hr, RTO ≤4hrs |
| **Usability** | - WCAG 2.1 AA compliant<br>- Mobile-responsive (PWA)<br>- Language: English (IE) |
| **Auditability** | - Immutable log: user, field, old/new value, timestamp, context<br>- 7-year retention for Central Bank compliance |

---

## **7. Data Model (Simplified)**

```mermaid
erDiagram
    CLIENT ||--o{ CLIENT_PROFILE : has
    CLIENT ||--o{ EMPLOYMENT : has
    CLIENT ||--o{ INCOME : has
    CLIENT ||--o{ EXPENSE : has
    CLIENT ||--o{ ASSET : has
    CLIENT ||--o{ LIABILITY : has
    CLIENT ||--o{ PROTECTION_POLICY : has
    CLIENT ||--o{ PENSION_SCHEME : has
    CLIENT ||--o{ GOAL : has
    CLIENT ||--o{ DEPENDENT : has
    CLIENT ||--|| KYC_VERIFICATION : has
    CLIENT ||--o{ DOCUMENT_UPLOAD : has
    CLIENT ||--|| NEEDS_ANALYSIS : generates

    CLIENT {
        string client_id PK
        string crm_id
        string client_type "Individual | Joint"
        bool is_joint
        string joint_client_id
        string status "Draft | InProgress | Completed"
        datetime created_at
        datetime updated_at
    }
    CLIENT_PROFILE {
        string profile_id PK
        string client_id FK
        string role "Primary | Secondary"
        string title
        string first_name
        string surname
        date dob
        string pps_number
        string address
        string eircode
        string email
        string mobile
        string tax_residency
        bool smoker
        string health_status
    }
    KYC_VERIFICATION {
        string client_id FK
        string id_document_url
        string proof_of_address_url
        string idv_provider_response
        string aml_risk_level
        bool verified
        datetime verified_at
    }
    NEEDS_ANALYSIS {
        string analysis_id PK
        string client_id FK
        decimal life_cover_gap
        decimal retirement_shortfall
        decimal education_funding_gap
        datetime generated_at
    }
    DOCUMENT_UPLOAD {
        string doc_id PK
        string client_id FK
        string file_url
        string doc_type "ID | ProofOfAddress | Policy | Pension | Other"
        json ocr_extracted_data
        bool ocr_verified
    }
    GOAL {
        string goal_id PK
        string client_id FK
        string description
        string timeframe
        string priority
        bool is_joint_goal
    }
    EMPLOYMENT {
        string employment_id PK
        string client_id FK
        string employer_name
        string employment_type
        decimal gross_income
        string income_frequency
        bool has_pension
        bool has_death_in_service
    }
    INCOME {
        string income_id PK
        string client_id FK
        string income_type
        decimal annual_amount
        bool ceases_on_death_illness
    }
    ASSET {
        string asset_id PK
        string client_id FK
        string asset_type
        string owner
        string institution
        decimal current_value
        bool sell_on_death_illness
    }
    LIABILITY {
        string liability_id PK
        string client_id FK
        string debt_type
        decimal balance
        int remaining_term_years
        bool has_protection
    }
    PROTECTION_POLICY {
        string policy_id PK
        string client_id FK
        string provider
        string policy_type
        decimal life_cover
        decimal illness_cover
        string purpose
    }
    PENSION_SCHEME {
        string pension_id PK
        string client_id FK
        string provider
        string pension_type
        decimal current_value
        int retirement_age
    }
```

---

## **8. Data Flow Diagram (Level 1)**

```mermaid
flowchart TD
    A[Client Portal / Mobile Web] -->|1. Submit Profile & Financial Data| B(Client Onboarding Service)
    A -->|2. Upload ID/Proof of Address| C[OCR & IDV Service]
    A -->|3. Upload Policy/Pension Docs| D[AI-OCR Engine]
    B -->|4. Persist Structured Data| E[(Onboarding DB)]
    D -->|5. Extracted Fields| B
    C -->|6. Verified KYC Status| B
    B -->|7. Trigger Needs Analysis| F[Needs Analysis Engine]
    F -->|8. Compute Gaps & Recommendations| B
    B -->|9. Generate Report| G[Report Generator]
    G -->|10. PDF Output| A
    B -->|11. Send for E-Sign| H[E-Signature Service]
    H -->|12. Signed Docs| E
    B -->|13. Sync Client Data| I[Broker CRM (BIS)]
    I -->|14. Pre-fill Known Data| B
    J[Advisor Dashboard] -->|15. View Alerts & Pipeline| B
    K[Analytics Dashboard] -->|16. Pull Metrics| E
```

---

## **9. Technology Stack (Recommended)**

| **Component** | **Technology** |
|--------------|----------------|
| **Frontend** | React (TypeScript), Formik/Yup, Material UI |
| **Backend** | Node.js (NestJS) or Python (FastAPI) |
| **Database** | PostgreSQL (EU-hosted, row-level security) |
| **OCR Engine** | Google Document AI or Azure Form Recognizer |
| **IDV / KYC** | Onfido, Jumio, or Trulioo |
| **E-Signature** | DocuSign or Adobe Sign |
| **Needs Analysis** | Custom rules engine (Python/TypeScript) |
| **CRM Integration** | REST API / Webhooks to BIS |
| **Reporting** | Puppeteer (Node) or WeasyPrint (Python) |
| **Analytics** | Metabase or custom React dashboard |
| **Cloud** | AWS (eu-west-1) or Azure (Ireland) |
| **Auth** | Auth0 or AWS Cognito (OAuth 2.0 + MFA) |
| **Monitoring** | Datadog / Sentry |

> **Note**: All third-party vendors must provide GDPR-compliant DPAs, ISO 27001/SOC 2 certification, and EU data residency guarantees.

---

## **10. Success Metrics (MVP)**

| **KPI** | **Target** | **Measurement** |
|--------|-----------|-----------------|
| Avg. Onboarding Time | ≤45 minutes | System-tracked session duration |
| Paper Form Usage Reduction | ≥90% | % fully digital vs. paper-assisted |
| Data Duplication | 0% | Validation: no re-entry of captured fields |
| OCR Accuracy | ≥85% | % fields correctly extracted (manual audit) |
| Client Drop-off Rate | <15% | % started but not completed in 30 days |
| Advisor Time Saved | ≥2 hours/client | Pre- vs. post-MVP time logs |
| CRM Sync Success | 100% | % records successfully pushed to BIS |
| KYC/AML Completion | 100% | % verified before onboarding complete |
| Client Satisfaction (CSAT) | ≥4.5 / 5 | Post-onboarding survey |
| Report Generation Rate | 100% | % completed onboards with PDF report |

---

## **11. Roadmap**

### **Phase 1: MVP – Retail Onboarding (Current Scope)**  
- **Timeline**: 4–6 months  
- **Deliverables**: Digital fact-find, OCR, needs analysis, e-sign, KYC, CRM sync, PDF report  

### **Phase 2: Enhanced Advisory & Corporate Onboarding**  
- Corporate client workflows  
- Product comparison engine  
- Client portal (ongoing engagement)  
- PEP screening & AML escalation  

### **Phase 3: Full Client Lifecycle Management**  
- Life-event triggers  
- Dynamic risk profiling  
- Multi-advisor collaboration  
- Engagement analytics  

### **Phase 4: AI-Driven Financial Wellness**  
- Anomaly detection in financial data  
- Cashflow forecasting & scenario modeling  
- Personalized educational nudges  

> **Strategic Principle**: Every phase builds on the **single source of truth** established in Phase 1—ensuring consistency, compliance, and scalability.

---

## **Attachments**
- `Factfind-2-clients.pdf` – Source of truth for data fields  
- `Prosperity and Protection Financial Services Challenge.pdf` – Business context  

--- 

Let me know if you'd like this as a downloadable document (e.g., PDF or Word) or need a version tailored for developers, compliance officers, or executives.