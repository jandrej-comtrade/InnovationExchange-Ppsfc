# 1. Executive Summary

Protection & Prosperity Financial Services (PPFS) seeks to digitize its paper-heavy client onboarding process into a secure, AI-enhanced, cloud-native platform. This MVP focuses on **retail (individual and joint) clients**, delivering a **guided, 45-minute max digital fact-find**, integrated **OCR-based document ingestion**, **real-time needs analysis**, **e-signature workflows**, and **built-in KYC/AML compliance**—all while ensuring **single-source data entry**, **role-based security**, and **seamless CRM integration**.

The system will serve as the foundation for future expansion to corporate clients and advanced advisory features.

---

# 2. Core MVP Scope (In-Scope vs Out-of-Scope)

| **In Scope (MVP)** | **Out of Scope (Post-MVP)** |
|--------------------|----------------------------|
| Digital fact-find for **individual & joint clients** (Client A/B) | Corporate/business client onboarding |
| Unified guided questionnaire replacing all paper forms | Advanced portfolio rebalancing tools |
| Save & resume functionality with auto-save | Full client portal beyond onboarding |
| Single data model: enter once, propagate everywhere | Integration with 3rd-party investment platforms |
| OCR extraction from uploaded policy docs (PDF/image) | AI-driven anomaly detection in financial data |
| Real-time needs analysis engine (replacing Excel logic) | Dynamic risk profiling via behavioral AI |
| Personalized PDF report generation (Financial Needs Summary) | Multi-language support |
| E-signature integration (DocuSign or equivalent) | Mobile-native app (PWA acceptable in MVP) |
| Built-in KYC/AML workflow with IDV (identity verification) | Politically Exposed Person (PEP) screening via external APIs |
| Role-based access (Client, Advisor, Admin) | Full audit trail UI (backend logging only in MVP) |
| CRM sync with Broker Information System (BIS) | Two-way sync with external financial planning tools |
| Cloud-hosted (EU data centers), GDPR-compliant | On-premise deployment option |
| Basic analytics dashboard (completion rate, drop-off points) | Predictive lead scoring or NPS integration |

---

# 3. Key User Roles & Permissions

| Role | Permissions |
|------|-------------|
| **Client (Individual or Joint)** | - View/edit own onboarding form<br>- Upload ID/docs<br>- E-sign documents<br>- View/download Needs Analysis Report<br>- Invite spouse (for joint onboarding) |
| **Advisor** | - View assigned clients’ progress<br>- Co-complete fact-find with client<br>- View/edit financial data<br>- Generate/adjust preliminary recommendations<br>- Trigger e-signature requests<br>- View AML/KYC status and documentation |
| **Admin / Support Staff** | - Input data from paper forms into digital workflow<br>- Upload and verify client documents<br>- Manually review and correct OCR-extracted data<br>- Monitor onboarding pipeline and client statuses<br>- Manage user accounts and access requests |
| **Compliance Officer** | - View all AML/KYC documentation and verification results<br>- Access immutable audit logs of data changes<br>- Flag high-risk clients for enhanced due diligence<br>- Ensure adherence to Consumer Protection Code and Central Bank guidelines |

> **Note**: All sensitive data—including ID scans, proof of address, financial statements, and PPS numbers—is encrypted and accessible only to authorized roles (Advisors and Admins) with a legitimate business need. Clients never see other clients’ data, and joint clients only see shared household data or their own individual sections as applicable.

---
# 4. High-Level Data Flow Diagram (DFD)

```mermaid
flowchart TD
    A[Client Portal / Mobile Web] -->|1. Submit Profile & Financial Data| B(Client Onboarding Service)
    A -->|2. Upload ID/Proof of Address| C[OCR & IDV Service]
    A -->|3. Upload Policy Docs (PDF/Image)| D[AI-OCR Engine]
    B -->|4. Persist Structured Data| E[(Onboarding DB)]
    D -->|5. Extracted Policy Fields| B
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


# 5. Core Data Model (Simplified)

```mermaid
erDiagram
    CLIENT ||--o{ CLIENT_PROFILE : has
    CLIENT ||--o{ EMPLOYMENT : has
    CLIENT ||--o{ INCOME : has
    CLIENT ||--o{ ASSET : has
    CLIENT ||--o{ LIABILITY : has
    CLIENT ||--o{ PROTECTION_POLICY : has
    CLIENT ||--o{ PENSION_SCHEME : has
    CLIENT ||--o{ GOAL : has
    CLIENT ||--o{ DEPENDENT : has
    CLIENT ||--|| KYC_VERIFICATION : has
    CLIENT ||--o{ DOCUMENT_UPLOAD : has
    CLIENT {
        string client_id PK
        string crm_id
        bool is_joint
        string joint_client_id
        datetime created_at
        datetime updated_at
    }
    CLIENT_PROFILE {
        string client_id FK
        string title
        string first_name
        string surname
        date dob
        string address
        string pps_number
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
    DOCUMENT_UPLOAD {
        string doc_id PK
        string client_id FK
        string file_url
        string doc_type
        string ocr_extracted_json
        bool ocr_verified
    }

## 6. Data Flow Diagram (DFD)

``mermaid
flowchart TD
    A[Client Portal] -->|1. Submit Data| B(Client Data Store)
    A -->|2. Upload Docs| C[OCR Engine]
    C -->|3. Structured Data| B
    B -->|4. Trigger| D[Needs Analysis Engine]
    D -->|5. Gaps & Scores| E[Report Generator]
    E -->|6. PDF| A
    A -->|7. e-Sign| F[DocuSign API]
    F -->|8. Signed Docs| B
    A -->|9. ID/Address Upload| G[Digital KYC Service]
    G -->|10. Verification Status| B
    B -->|11. Sync| H[Broker CRM]
    I[Advisor Dashboard] -->|12. View/Edit| B
    I -->|13. Draft Recs| J[Recommendations Module]
    J -->|14. Client Review| A
    K[Admin] -->|15. Paper Input| A
    L[Management] -->|16. Analytics| M[Analytics Engine]
    B --> M

# 6. Key System Components & Integrations

| Component | Technology Recommendation | Responsibility |
|---------|--------------------------|----------------|
| **Frontend** | React (TypeScript) with Formik, Yup, and React Hook Form | Responsive, guided questionnaire with auto-save, validation, and joint-client support |
| **Backend** | Node.js (NestJS) or Python (FastAPI) | RESTful API, orchestration of data flows, business logic, and integration routing |
| **Database** | PostgreSQL (hosted in EU – e.g., AWS eu-west-1 or Azure Ireland) | ACID-compliant storage with row-level security, audit logging, and GDPR-compliant data handling |
| **OCR Engine** | Google Document AI or Azure Form Recognizer | Extract structured fields (policy number, insurer, coverage, premiums, maturity) from uploaded PDFs/images of life insurance schedules, pension statements, etc. |
| **IDV / KYC** | Onfido, Jumio, or Trulioo | Real-time identity verification via mobile camera (ID + liveness + proof of address); AML risk scoring |
| **E-Signature** | DocuSign or Adobe Sign | Legally binding digital signing of Terms of Business, Consent, and Letters of Authority |
| **Needs Analysis Engine** | Custom rules engine (Python or TypeScript) | Replicate PPFS’s Excel-based calculators for protection gaps, retirement shortfall, and income replacement; recalculates in real time on data change |
| **CRM Integration** | REST API / Webhooks to Broker Information System (BIS) | Bi-directional sync: pre-fill known client data on start; push completed onboarding record to CRM upon sign-off |
| **Reporting** | Puppeteer (Node) or WeasyPrint (Python) | Generate branded, printable PDF “Financial Needs Analysis Summary” with charts and gap highlights |
| **Analytics Dashboard** | Metabase or custom React dashboard | Track funnel metrics: completion rate, average time, drop-off points; alert advisors on client actions |
| **Cloud Infrastructure** | AWS (eu-west-1) or Microsoft Azure (Ireland) | Fully managed, scalable, and secure cloud environment with encryption at rest (AES-256) and in transit (TLS 1.3+) |
| **Authentication** | Auth0 or AWS Cognito | OAuth 2.0 / OIDC with MFA for advisors and admins; secure client session tokens |

> **Note**: All third-party services must be GDPR-compliant and support data residency in the European Union. Integration contracts will be defined via OpenAPI 3.0 specifications.

#  7. Guided Onboarding Workflow (User Journey)

7.1. **Client Starts Onboarding**  
   - Enters email → receives secure, time-limited link via email/SMS  
   - Selects onboarding type: **Individual** or **Joint**  
   - (If joint) Client A enters Client B’s contact details → system sends invitation to Client B with secure link

7.2. **Profile & KYC/AML Verification**  
   - Client(s) enter personal details (name, DOB, address, PPS, tax residency, etc.)  
   - Upload **proof of identity** (passport/driving licence) and **proof of address** (utility bill/bank statement)  
   - System triggers **digital ID verification (IDV)** via integrated provider (e.g., Onfido)  
   - Real-time feedback: “Verification successful” or “Resubmit document”  
   - For higher-risk profiles, system prompts additional AML questions (source of funds, PEP status)

7.3. **Financial Fact-Find (Guided, Section-by-Section)**  
   - **Goals**: Define financial objectives (e.g., “Retire at 65”, “Cover mortgage on death”) with timeframe & priority  
   - **Dependents**: List children/dependents and specify protection needs  
   - **Employment**: Up to 4 employments per client (auto-filled if existing CRM data exists)  
   - **Income**: System pre-fills employment income; client adds rental, dividends, pensions, etc. (max 4 per type, 10 for rental)  
   - **Expenses**: Itemized or simplified total monthly expense entry  
   - **Assets**: Cash, investments, property, business interests (max 7 per type, 1 family home, 10 investment properties)  
   - **Liabilities**: Mortgages, loans, credit cards (linked to asset protection flags)  
   - **Existing Protection**: Life, illness, income protection, health cover  
   - **Pensions**: Previously funded and current schemes (auto-linked to employment data)  
   - **OCR Upload**: At any point, client can upload policy documents (PDF/image) → AI extracts insurer, policy number, cover amounts, premiums → fields auto-populated (with manual review option)

7.4. **Real-Time Needs Analysis & Gap Identification**  
   - As data is entered or updated, the **Needs Analysis Engine** dynamically calculates:  
     - Life/illness protection gaps  
     - Retirement income shortfall  
     - Education funding needs  
     - Inheritance provisions  
   - Results displayed in plain language: e.g., *“You have a €250,000 life cover gap to protect your mortgage and dependents.”*

7.5. **Personalized Client Report Generation**  
   - System compiles all inputs and analysis into a branded **“Financial Needs Analysis Summary”**  
   - Includes:  
     - Household financial snapshot  
     - Visual charts of assets vs. liabilities, income vs. expenses  
     - Clear gap statements with € values  
     - Next-step recommendations (non-binding)  
   - Client can **preview**, **download as PDF**, or **request printed copy**

7.6. **E-Signature & Compliance Finalization**  
   - Client reviews and e-signs:  
     - Terms of Business  
     - Consent to Contact & Data Processing  
     - Letter of Authority (for existing policy verification)  
     - Client Declaration (accuracy of information)  
   - All signed documents stored securely and linked to client record

7.7. **Advisor Handoff & CRM Sync**  
   - System notifies assigned advisor: *“Client [Name] has completed onboarding – ready for review”*  
   - Advisor accesses full record, validates OCR/data, adjusts assumptions, and prepares preliminary advice  
   - Complete client profile **syncs to Broker Information System (BIS CRM)** with status: *“Onboarding Complete – Awaiting Advice”*  
   - All actions logged for audit (who changed what and when)

> **Note**: At any stage, the client or admin can **save and resume**. Unfinished sessions are retained for 90 days. Paper-based submissions are entered by staff into the same digital workflow, ensuring consistency.


# 8. Security & Compliance Requirements

The onboarding system must adhere to the highest standards of data protection, regulatory compliance, and operational security, in alignment with Irish and EU regulations—including the **General Data Protection Regulation (GDPR)**, **Central Bank of Ireland Consumer Protection Code**, and **Anti-Money Laundering (AML) directives**.

### Core Requirements:

- **Data Residency**: All personal and financial data must be stored exclusively in **EU-based data centers** (e.g., AWS eu-west-1 / Azure Ireland). No data may be processed or stored outside the European Economic Area (EEA) without explicit legal basis and client consent.
  
- **Encryption**:
  - **In transit**: TLS 1.3+ enforced across all client-server and service-to-service communications (HTTPS only).
  - **At rest**: AES-256 encryption for all databases, file storage (e.g., uploaded IDs, policy documents), and backups.

- **Authentication & Access Control**:
  - **Role-Based Access Control (RBAC)**: Enforced at both UI and API layers. Clients can only access their own records; advisors see only assigned clients; admins have broader but audited access.
  - **Multi-Factor Authentication (MFA)**: Required for all PPFS staff (advisors, admins, compliance officers).
  - **Secure client sessions**: Time-bound, revocable tokens with automatic logout after 15 minutes of inactivity.

- **Audit & Record Keeping**:
  - Immutable **audit log** capturing:  
    `Who` (user ID), `What` (field changed), `From/To` (old/new value), `When` (timestamp), `Why` (optional context).  
  - Logs retained for **minimum 7 years** to meet Central Bank record-keeping obligations.
  - Full version history of fact-find responses and signed documents.

- **Consent Management**:
  - Explicit, granular opt-in for:
    - Processing of personal data
    - Use of data for needs analysis
    - Marketing communications
    - Sharing with third parties (e.g., insurers via Letter of Authority)
  - Clients can withdraw consent at any time; system respects and logs withdrawal.

- **Vulnerable Client Handling**:
  - Dedicated field in onboarding flow to flag vulnerability (per Central Bank guidance).
  - Triggers advisor alerts and ensures reasonable accommodations (e.g., extended time, simplified language).

- **Document Security**:
  - Uploaded ID documents, proof of address, and financial statements are:
    - Stored in isolated, encrypted buckets
    - Accessible only to authorized roles
    - Automatically redacted or masked in non-compliance UI contexts
  - System prevents download or forwarding of sensitive documents by clients.

- **Vulnerability & Threat Management**:
  - Monthly **penetration testing** by accredited third party.
  - Automated **dependency scanning** and patching (OWASP Top 10 compliance).
  - Annual **GDPR compliance audit** and **Data Protection Impact Assessment (DPIA)**.

- **Backup & Disaster Recovery**:
  - Daily encrypted backups with 30-day retention.
  - Recovery Point Objective (RPO): ≤ 1 hour  
    Recovery Time Objective (RTO): ≤ 4 hours

- **Third-Party Integrations**:
  - All vendors (e-signature, IDV, OCR, CRM) must provide:
    - GDPR-compliant Data Processing Agreements (DPAs)
    - ISO 27001 or SOC 2 certification
    - EU data processing guarantees

> **Note**: The system design must enable PPFS to demonstrate **“accountability”** under GDPR Article 5(2)—proving compliance through documented policies, logs, and audit trails.


# 9. Success Metrics (MVP)

The following Key Performance Indicators (KPIs) will be used to measure the success of the MVP implementation, aligned with PPFS’s strategic goals of efficiency, compliance, client experience, and advisor enablement.

| KPI | Target | Measurement Method |
|-----|--------|---------------------|
| **Average Onboarding Completion Time** | ≤ 45 minutes | System-tracked session duration from start to final e-signature |
| **Paper Form Usage Reduction** | ≥ 90% | % of onboarding sessions completed fully digitally vs. paper-assisted |
| **Data Entry Duplication** | 0% | Validation rule: no field should be manually re-entered if already captured in profile |
| **OCR Auto-Fill Accuracy** | ≥ 85% | % of policy/document fields correctly extracted vs. total fields; measured via manual audit sample |
| **Client Drop-off Rate** | < 15% | % of started sessions not completed within 30 days |
| **Advisor Time Saved per Onboarding** | ≥ 2 hours | Pre- vs. post-MVP time logs for advisors (data entry, follow-ups, document chasing) |
| **CRM Sync Success Rate** | 100% | % of completed onboarding records successfully pushed to Broker Information System (BIS) |
| **KYC/AML Verification Completion Rate** | 100% | % of clients with verified ID and address before onboarding completion |
| **Client Satisfaction (CSAT)** | ≥ 4.5 / 5 | Post-onboarding survey: “How easy was it to complete your financial review?” |
| **Needs Analysis Report Generation Rate** | 100% | % of completed onboards that produce a personalized PDF report |

> **Note**: Baseline metrics will be captured from the current paper-based process prior to MVP launch to enable accurate before/after comparison. All metrics will be visible in the Analytics Dashboard for continuous monitoring and process improvement.


# 🚀 10. Next Steps / Roadmap

The MVP described in this document establishes a modern, compliant, and client-centric onboarding experience for **retail (individual and joint) clients** at Protection & Prosperity Financial Services (PPFS). To ensure strategic alignment and scalable growth, the following phased roadmap is recommended:

## Phase 1: MVP – Retail Client Onboarding (Current Scope)
- **Focus**: End-to-end digital onboarding for individuals and couples  
- **Key Deliverables**:  
  - Unified guided fact-find with save/resume  
  - OCR-driven policy document ingestion  
  - Real-time needs analysis engine (protection + retirement)  
  - E-signature integration and KYC/AML workflow  
  - Personalized Financial Needs Analysis Report (PDF)  
  - CRM sync with Broker Information System (BIS)  
- **Timeline**: 4–6 months from project kickoff  

## Phase 2: Enhanced Advisory & Corporate Onboarding
- **Focus**: Extend platform to support business clients and deepen advisor tools  
- **Key Enhancements**:  
  - Onboarding workflows for **corporate clients** (directors, company financials, UBO verification)  
  - Advanced **product comparison engine** (life, pension, investment)  
  - **Client portal** for ongoing document sharing, goal tracking, and policy management  
  - Integration with **external financial planning tools** (e.g., Voyant, MoneyGuide)  
  - **Automated AML escalation** for PEPs and high-risk clients  

## Phase 3: Full Client Lifecycle Management
- **Focus**: Transform onboarding into a continuous advice relationship  
- **Key Features**:  
  - **Trigger-based reviews**: automatic alerts for life events (e.g., new child, job change)  
  - **Dynamic risk profiling** with periodic reassessment  
  - **Client engagement analytics**: NPS, session heatmaps, drop-off insights  
  - **Multi-advisor collaboration** for complex household cases  

## Phase 4: AI-Driven Financial Wellness
- **Focus**: Proactive, predictive financial guidance  
- **Innovations**:  
  - **AI gap detection**: anomaly detection in income/assets vs. peer benchmarks  
  - **Cashflow forecasting** with scenario modeling (“What if I retire at 60?”)  
  - **Personalized content engine**: educational nudges based on client stage and goals  

> **Strategic Principle**: Each phase builds on the **single source of truth** established in Phase 1—ensuring data consistency, regulatory compliance, and seamless user experience across the client lifecycle.

This roadmap positions PPFS not only to **streamline onboarding** but to become a **trusted, tech-enabled financial partner**—delivering scalable, consistent, and compliant advice across all client segments.
	
	