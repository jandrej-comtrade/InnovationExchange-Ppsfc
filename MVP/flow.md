# PPFS Digital Client Onboarding System  
## System Flow Documentation  

**Based on**:  
- `Comprehensive MVP Merged_VB_JA_.md` (v1.1, April 2025)  
- `Factfind-2-clients.pdf` (data structure reference)  

---

### 1. User Workflows  

#### 1.1 Client Onboarding Journey (Individual or Joint)  

```mermaid
flowchart TD
    A[Client receives secure onboarding link] --> B{Client Type?}
    B -->|Individual| C[Complete Personal Details]
    B -->|Joint| D[Invite Spouse + Complete Personal Details]
    C --> E[Complete Sections: Dependents, Employment, Income, Expenses, Assets, Liabilities, Protection, Pensions, Goals, Estate Planning]
    D --> E
    E --> F[Upload ID + Proof of Address]
    F --> G[Upload Policy/Pension Docs]
    G --> H[Review OCR-Extracted Data (if needed)]
    H --> I[View Real-Time Needs Analysis]
    I --> J[E-Sign: Terms, Consent, LOA, Declaration]
    J --> K[Download “Your Financial Needs Analysis” PDF]
    K --> L[Onboarding Complete]
```

**Key Behaviors**:  
- Auto-save every 60s; session expires after 30 min inactivity  
- Joint clients see **tabs**: *Client A*, *Client B*, *Household*  
- Needs analysis recalculates instantly on data change  
- All uploads trigger async OCR/IDV processing  

#### 1.2 Advisor Workflow  

```mermaid
flowchart LR
    A[Advisor sends onboarding link] --> B[Monitor pipeline: Invited → In Progress → Awaiting Signature → Complete]
    B --> C[Co-complete fact-find if needed]
    C --> D[Review/adjust Needs Analysis]
    D --> E[Draft/share product recommendations]
    E --> F[Receive alert on client completion]
```

**Key Behaviors**:  
- Advisor can pre-fill data from CRM (BIS) at session start  
- Real-time visibility into KYC status (*Pending / Verified / Escalated*)  
- Full audit trail of all advisor edits  

#### 1.3 Admin / Compliance Workflow  

```mermaid
flowchart LR
    A[Admin uploads paper form data] --> B[Review OCR output]
    B --> C[Correct extracted fields]
    C --> D[Resend e-sign if failed]
    D --> E[Monitor onboarding pipeline]
    
    F[Compliance Officer] --> G[Review flagged clients]
    G --> H[Override KYC status if needed]
    H --> I[Audit immutable logs]
```

---

### 2. Data Flows  

#### 2.1 End-to-End Onboarding Data Flow  

```mermaid
flowchart TD
    ClientPortal[Client Portal (React PWA)] -->|1. Submit profile & financial data| OnboardingService[Onboarding Service (NestJS/FastAPI)]
    ClientPortal -->|2. Upload ID/Proof of Address| IDVService[IDV Service (Onfido/Jumio)]
    ClientPortal -->|3. Upload Policy/Pension Docs| OCRService[OCR Service (Google Doc AI)]
    
    OnboardingService -->|4. Persist data| Database[(PostgreSQL)]
    OCRService -->|5. Return extracted fields| OnboardingService
    IDVService -->|6. Return KYC status| OnboardingService
    
    OnboardingService -->|7. Trigger recalc| NeedsAnalysis[Needs Analysis Engine]
    NeedsAnalysis -->|8. Return gaps & recommendations| OnboardingService
    
    OnboardingService -->|9. Generate HTML| ReportService[Report Generator (Puppeteer)]
    ReportService -->|10. Return PDF URL| ClientPortal
    
    OnboardingService -->|11. Initiate signing| ESignService[E-Signature (DocuSign)]
    ESignService -->|12. Return signed status| OnboardingService
    OnboardingService -->|13. Push to CRM| CRMBIS[Broker CRM (BIS)]
    
    CRMBIS -->|14. Pre-fill known data| OnboardingService
```

#### 2.2 Data Persistence Model  

- **Single Source of Truth**: All user input stored in normalized PostgreSQL tables (`CLIENT_PROFILE`, `EMPLOYMENT`, `INCOME`, etc.)  
- **Real-Time Sync**: Changes propagate instantly to Needs Analysis Engine and UI  
- **Immutable Audit Log**: Every field change logged with user, timestamp, old/new value  
- **Document Storage**: All uploads stored in S3/Azure Blob with AES-256 encryption  

---

### 3. Integration Points  

| Integration | Direction | Protocol | Trigger | Payload Example |
|------------|----------|----------|--------|----------------|
| **IDV (Onfido/Jumio)** | Outbound → Inbound | REST + Webhook | Client uploads ID/proof | `{ client_id, file_urls }` → `{ verified: true, risk_level: "Low" }` |
| **OCR (Google Doc AI)** | Outbound → Inbound | REST + Queue | Client uploads policy/pension doc | `{ doc_type: "Policy", file_url }` → `{ insurer: "...", sum_insured: 500000 }` |
| **E-Signature (DocuSign)** | Outbound → Inbound | REST + Webhook | Client clicks “Sign” | `{ client_id, docs: ["ToB", "Consent", ...] }` → `{ status: "Completed" }` |
| **CRM (BIS)** | Bi-directional | REST | Session start / E-sign complete | `{ client_id, crm_id, profile_data }` ↔ `{ crm_id, prefill_data }` |
| **Auth (Auth0)** | Inbound | OAuth 2.0 | Login | JWT with `role` claim |
| **Analytics Dashboard** | Outbound | REST | Page load / event | `{ event: "onboarding_complete", client_id }` |

**Critical Contracts**:  
- **Webhooks**: Must be signed (HMAC) and idempotent  
- **CRM Sync**: Must include `crm_id` for updates; create new record if missing  
- **OCR Output**: Must match schema: `{ insurer, policy_number, sum_insured, premium, term, maturity }`  

---

### 4. Error Handling  

#### 4.1 Failure Scenarios & Recovery  

| Component | Failure Scenario | Handling Strategy |
|----------|------------------|-------------------|
| **Client Portal** | Network timeout on save | Retry with exponential backoff; show “Offline” banner |
| **OCR Service** | Document unreadable (<85% confidence) | Flag for admin review; notify client to re-upload |
| **IDV Service** | Liveness check fails | Allow 2 retries; escalate to “Enhanced Due Diligence” if fails again |
| **Needs Analysis** | Calculation error (e.g., divide by zero) | Return `error: true` + default gaps; log to Sentry |
| **E-Signature** | DocuSign API error | Queue for retry; notify admin to resend manually |
| **CRM Sync** | BIS API down | Store payload in dead-letter queue; retry hourly for 24h |
| **Database** | Write conflict (joint client) | Use row-level locking; show “Another user is editing” message |

#### 4.2 Monitoring & Alerts  

- **Critical Alerts (PagerDuty)**:  
  - CRM sync failure rate >5%  
  - OCR accuracy <80% for 1h  
  - Needs analysis latency >10s  
- **Dashboard Metrics (Datadog)**:  
  - Session drop-off rate by section  
  - KYC verification success rate  
  - Avg. onboarding time (target: ≤45 min)  

#### 4.3 Data Consistency  

- **Idempotency Keys**: All POST/PUT requests include `X-Idempotency-Key`  
- **Transactional Boundaries**:  
  - Fact-find section updates: single DB transaction  
  - OCR/IDV results: async but versioned (`document_upload.ocr_version`)  
- **Reconciliation Job**: Nightly job validates CRM ↔ Onboarding DB sync  

---

### Appendix: Key Constraints  

- **GDPR**: All PII encrypted at rest; data residency in EU only  
- **Performance**:  
  - Page load <2s  
  - OCR <15s/doc  
  - Needs analysis <5s  
- **Compliance**:  
  - Immutable audit logs retained 7 years  
  - RBAC + MFA for all staff roles  

---  
*This flow documentation aligns with PPFS MVP Spec v1.1 (April 2025). All integrations require EU data residency and GDPR-compliant DPAs.*