**MVP/Prototype Specification: PPFS Digital Client Onboarding System**

Prepared by: Senior Business Analyst & Requirements Engineering Specialist  
Date: April 2025  
Version: 1.0

**1\. Executive Summary**

This document outlines the Minimum Viable Product (MVP) for the Digital Client Onboarding System for Protection & Prosperity Financial Services (PPFS). The MVP focuses on digitizing the current paper-heavy, multi-form client onboarding process into a secure, compliant, and user-friendly digital experience. The system will support individual and joint clients, integrate AI/OCR, enforce GDPR-compliant data handling, and deliver real-time financial needs analysis.

**2\. Core Objectives**

- Replace paper-based fact-find and consent workflows with a guided digital intake.
- Eliminate redundant data entry through a single source of truth.
- Automate document processing via AI-powered OCR.
- Enable real-time financial gap analysis based on PPFS house views.
- Deliver a personalized client report as a tangible output.
- Embed KYC/AML compliance into the onboarding flow.
- Ensure role-based access, auditability, and secure cloud hosting.

**3\. MVP Scope (In-Scope vs Out-of-Scope)**

|     |     |
| --- | --- |
| Individual & joint client onboarding | Corporate/B2B client onboarding |
| Digital fact-find based on Factfind-2-clients.pdf | Full estate planning module |
| OCR for life insurance, pension, and investment documents | OCR for non-standard financial docs (e.g., trust deeds) |
| Real-time needs analysis (life cover, income protection, retirement) | Full investment risk profiling engine |
| E-signature integration (DocuSign or equivalent) | Multi-party signing workflows |
| KYC/AML verification via ID scan + utility bill | PEP/sanctions screening via third-party APIs |
| Client-facing portal + advisor dashboard | Mobile native app (iOS/Android) |
| CRM (Broker Information System) sync via API | Full policy admin system integration |
| PDF report generation | Interactive client dashboard with scenario modeling |

**4\. User Roles & Permissions**

|     |     |
| --- | --- |
| Client (Individual or Joint) | \- Complete onboarding questionnaire or print it with predefined data (data which is duplicated on pages)  <br>\- Upload ID/proof of address/documents  <br>\- View/save progress  <br>\- E-sign forms  <br>\- Download needs analysis report |
| Advisor | \- Invite client to onboarding  <br>\- View/edit client data  <br>\- Trigger needs analysis  <br>\- Draft recommendations  <br>\- Monitor client progress  <br>\- Confirm AML/KYC completion |
| Admin / Support Staff | \- Input data from paper forms  <br>\- Upload/verify client documents  <br>\- Resolve OCR errors  <br>\- Manage e-signature requests |
| Compliance Officer | \- Audit logs  <br>\- Review flagged high-risk clients  <br>\- Override AML/KYC status |
| System Admin | \- Manage users, roles, integrations  <br>\- Configure house views & calculator logic |

**5\. Key Features & Functional Requirements**

**5.1 Fully Digital Client Intake**

- Guided questionnaire mirroring the structure of _Factfind-2-clients.pdf_.
- Sections: Personal Details, Dependents, Employment, Income, Expenses, Assets, Liabilities, Protection, Retirement, Goals, Estate Planning.
- Dynamic form logic: Show/hide fields based on client type (individual/joint), employment status, etc.
- Save & Resume: Auto-save every 60 seconds; session timeout after 30 mins of inactivity. Session should resume later. Discarded after some days period if not finished.
- Estimated completion time: ≤45 minutes (validated via usability testing).

**5.2 Single Data Entry, Multiple Uses**

- Central Client Profile Entity stores:
  - Name, DOB, address, PPS, contact info, tax residency, smoker/health status.
- All downstream documents (Terms of Business, LoA, fact-find sections) reference this entity.
- Changes propagate in real time.

**5.3 Electronic Signatures**

- Integrate DocuSign API (or compliant alternative).
- Required signatures:
  - Terms of Business
  - Consent to Contact
  - Letter of Authority (for existing policies)
  - Client Declaration (from fact-find)

**5.4 OCR Data Capture**

- Clients upload PDFs/images of:
  - Fulfilled paper version of collected data
  - Life/serious illness policies
  - Pension statements
  - Investment schedules
- AI/ML model extracts:
  - Insurer, policy number, sum insured, premium, term, maturity date
- Human-in-the-loop: Admin can correct misreads before saving.

**5.5 Real-Time Needs Analysis**

- Calculator Engine replicates Excel logic for:
  - Life cover gap (based on debts, dependents, inheritance goals)
  - Income protection need
  - Retirement shortfall
- Inputs: Live client data + configurable house view assumptions (e.g., inflation rate, return assumptions).
- Output: Gap amounts (€) and recommended coverage/contributions.

**5.6 Personalized Client Report**

- Auto-generated PDF report titled: _"Your Financial Needs Analysis - \[Client Name(s)\]"_
- Sections:
  - Summary of current position (assets, income, protection)
  - Identified gaps (with € values)
  - Next steps (advisor-led recommendations pending)
- Branded, printable, and client-friendly (no jargon).

**5.7 Standardized Recommendations Workflow**

- Post-analysis, system suggests preliminary product types (e.g., "Level Term Life: €500k, 25 yrs").
- Advisor can:
  - Accept/edit suggestions
  - Add narrative
  - Share draft with client for feedback
- Full audit trail of changes and approvals.

**5.8 Compliance & AML Checks**

- Step 1: Client uploads:
  - Government-issued ID (passport/driving licence)
  - Proof of address (<3 months old)
- Step 2: System validates via ID verification API (e.g., Onfido, Jumio).
- Step 3: Risk-based triggers:
  - High net worth → Source of funds declaration
  - Non-EU residency → Enhanced due diligence
- Status visible to advisor: AML Pending / Verified / Escalated

**5.9 Joint Client Support**

- Onboarding initiated as Individual or Joint.
- For Joint:
  - Single session with tabs: Client A / Client B / Household
  - Shared sections: Goals, Dependents, Joint Assets/Liabilities
  - Separate sections: Employment, Personal Income, Health
- Needs analysis runs at household level.

**5.10 CRM Integration**

- Bi-directional sync with Broker Information System:
  - New prospect → Create client record in CRM
  - Existing client → Pre-fill known fields (name, DOB, email)
- Sync triggers: On submission, on e-signature completion.

**5.11 Analytics & Tracking**

- Advisor Dashboard:
  - Pipeline view: Prospects by stage (Invited → In Progress → Awaiting Signature → Complete)
  - Alerts: "Client X completed fact-find - ready for review"
- Management Dashboard:
  - Completion rate, avg. time, drop-off points
  - AML verification success rate

**6\. Non-Functional Requirements**

|     |     |
| --- | --- |
| Security | \- GDPR-compliant  <br>\- Data stored in EU (Irish) cloud region  <br>\- Encryption at rest & in transit (TLS 1.3+)  <br>\- RBAC with MFA for staff |
| Performance | \- <2s page load  <br>\- OCR processing <15s per doc  <br>\- Needs analysis <5s |
| Availability | \- 99.5% uptime (business hours)  <br>\- Daily backups, 7-day rollback |
| Usability | \- WCAG 2.1 AA compliant  <br>\- Mobile-responsive  <br>\- Language: English (IE) |
| Auditability | \- Full change log (user, field, old/new value, timestamp)  <br>\- Immutable event trail for compliance |

**7\. Data Model (Simplified)**

```mermaid
erDiagram
    CLIENT ||--o{ CLIENT_PROFILE : has
    CLIENT {
        string client_id PK
        string client_type "Individual | Joint"
        datetime created_at
        string status "Draft | InProgress | Completed"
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
        string address_line1
        string eircode
        string email
        string mobile
        bool smoker
        string health_status
    }
    CLIENT ||--o{ EMPLOYMENT : has
    CLIENT ||--o{ INCOME : has
    CLIENT ||--o{ EXPENSE : has
    CLIENT ||--o{ ASSET : has
    CLIENT ||--o{ LIABILITY : has
    CLIENT ||--o{ PROTECTION_POLICY : has
    CLIENT ||--o{ GOAL : has
    CLIENT ||--o{ DOCUMENT : uploads
    CLIENT ||--|| NEEDS_ANALYSIS : generates
    NEEDS_ANALYSIS {
        string analysis_id PK
        string client_id FK
        decimal life_cover_gap
        decimal retirement_shortfall
        datetime generated_at
    }
    DOCUMENT {
        string doc_id PK
        string client_id FK
        string doc_type "ID | ProofOfAddress | Policy | Pension"
        string file_url
        json ocr_extracted_data
        string verification_status
    }
```

**8\. Data Flow Diagram (Level 1)**

```mermaid
flowchart TD
    A[Client Portal] -->|'1.' Submit Data| B(Client Onboarding Service)
    A -->|'2.' Upload Docs| C(Document Service)
    C -->|'3.' OCR Extraction| D[AI/ML Engine]
    D -->|'4.' Structured Data| B
    B -->|'5.' Trigger Analysis| E(Needs Analysis Engine)
    E -->|'6.' Gap Results| F[Report Generator]
    F -->|'7.' PDF Report| A
    B -->|'8.' Push to CRM| G[Broker Information System]
    B -->|'9.' Initiate E-Sign| H[DocuSign API]
    H -->|'10.' Signed Docs| B
    I[Advisor Dashboard] -->|'11.' View/Edit| B
    I -->|'12.' Confirm AML| J[KYC/AML Service]
    J -->|'13.' Verify ID| K[ID Verification API]
```

**9\. Technology Stack (Recommended)**

|     |     |
| --- | --- |
| Frontend | React (TypeScript), Formik, Material UI |
| Backend | Node.js / Python (FastAPI), PostgreSQL |
| OCR/AI | Google Document AI or Azure Form Recognizer |
| E-Signature | DocuSign API |
| ID Verification | Onfido or Jumio |
| Cloud | AWS (eu-west-1) or Azure (Ireland) |
| CRM Integration | REST API / Webhooks |
| Auth | OAuth 2.0 + MFA (Auth0 or Azure AD) |
| Monitoring | Datadog / Sentry |

**10\. Success Metrics (MVP)**

- Client: ≥80% completion rate; avg. time ≤40 mins
- Advisor: 50% reduction in manual data entry
- Compliance: 100% AML/KYC captured before advice
- Ops: 70% reduction in onboarding cycle time

**11\. Next Steps**

- Finalize house view assumptions with PPFS advisors.
- Map all fields from _Factfind-2-clients.pdf_ to data model.
- Procure OCR and ID verification vendor trials.
- Build clickable prototype for usability testing.
- Define API contract with Broker Information System.

Attachments:

- Factfind-2-clients.pdf - Source of truth for data fields
- Prosperity and Protection Financial Services Challenge.pdf - Business context