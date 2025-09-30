# PPFS Digital Client Onboarding System  
## Backend Implementation Guide  

**Version**: 1.0  
**Date**: 2025-04-27  

---

### 1. Document Header  

This guide outlines a practical, secure, and scalable backend implementation for the Protection & Prosperity Financial Services (PPFS) Digital Client Onboarding MVP (v1.1). The system supports individual/joint retail onboarding, OCR, KYC, real-time needs analysis, e-signature workflows, CRM sync, and PDF report generation—all hosted in the EU with GDPR compliance.

---

### 2. API Design  

All endpoints follow REST conventions and return `application/json`. Base URL: `/api/v1`.

| Endpoint | Method | Description | Auth Required |
|--------|--------|-------------|----------------|
| `/clients` | `POST` | Create new client session (individual or joint) | Advisor |
| `/clients/{id}` | `GET` | Fetch full client onboarding state | Client, Advisor |
| `/clients/{id}` | `PATCH` | Update client profile or section data | Client, Advisor |
| `/clients/{id}/documents` | `POST` | Upload ID, proof of address, or policy docs | Client |
| `/clients/{id}/ocr/verify` | `POST` | Admin verifies/corrects OCR output | Admin |
| `/clients/{id}/kyc/verify` | `POST` | Trigger IDV provider (Onfido/etc.) | System |
| `/clients/{id}/analysis` | `GET` | Recalculate & return needs analysis | Any |
| `/clients/{id}/report` | `GET` | Generate & return signed PDF report URL | Client, Advisor |
| `/clients/{id}/esign` | `POST` | Initiate e-signature flow (DocuSign) | Client |
| `/clients/{id}/sync-crm` | `POST` | Push final data to BIS CRM | System |
| `/webhooks/onfido` | `POST` | Handle KYC verification result | Public (signature-verified) |
| `/webhooks/docusign` | `POST` | Handle e-signature completion | Public (signature-verified) |

**Example: Create Client Session**  
```http
POST /api/v1/clients
Content-Type: application/json
Authorization: Bearer <advisor_jwt>

{
  "client_type": "Joint",
  "primary_email": "john@example.com",
  "secondary_email": "jane@example.com"
}
```

**Response**:  
```json
{
  "client_id": "cl_abc123",
  "session_url": "https://ppfs.app/onboard/cl_abc123?token=eyJ..."
}
```

---

### 3. Data Models  

All tables reside in a PostgreSQL 15 database with Row-Level Security (RLS) enabled. Sensitive fields (e.g., `pps_number`) are encrypted at rest.

#### `clients`
| Field | Type | Description |
|------|------|-------------|
| `client_id` | UUID (PK) | Unique client session ID |
| `crm_id` | TEXT | BIS CRM external ID |
| `client_type` | TEXT | `"Individual"` or `"Joint"` |
| `status` | TEXT | `"Draft"`, `"InProgress"`, `"Completed"` |
| `created_at` | TIMESTAMPTZ | |
| `updated_at` | TIMESTAMPTZ | |

#### `client_profiles`
| Field | Type | Description |
|------|------|-------------|
| `profile_id` | UUID (PK) | |
| `client_id` | UUID (FK → clients) | |
| `role` | TEXT | `"Primary"` or `"Secondary"` |
| `first_name`, `surname`, `dob`, `pps_number` | TEXT/DATE | |
| `email`, `mobile`, `address`, `eircode` | TEXT | |
| `tax_residency`, `smoker`, `health_status` | TEXT/BOOL | |

#### `kyc_verifications`
| Field | Type | Description |
|------|------|-------------|
| `client_id` | UUID (PK, FK) | |
| `id_document_url` | TEXT | S3 presigned URL |
| `proof_of_address_url` | TEXT | |
| `idv_provider_response` | JSONB | Raw webhook payload |
| `aml_risk_level` | TEXT | `"Low"`, `"Medium"`, `"High"` |
| `verified` | BOOL | |
| `verified_at` | TIMESTAMPTZ | |

#### `document_uploads`
| Field | Type | Description |
|------|------|-------------|
| `doc_id` | UUID (PK) | |
| `client_id` | UUID (FK) | |
| `file_url` | TEXT | S3 object key |
| `doc_type` | TEXT | `"Policy"`, `"Pension"`, `"ID"`, etc. |
| `ocr_extracted_data` | JSONB | `{ insurer: "...", policy_number: "..." }` |
| `ocr_verified` | BOOL | |

#### `needs_analysis`
| Field | Type | Description |
|------|------|-------------|
| `analysis_id` | UUID (PK) | |
| `client_id` | UUID (FK) | |
| `life_cover_gap` | NUMERIC | |
| `retirement_shortfall` | NUMERIC | |
| `generated_at` | TIMESTAMPTZ | |

*(Other tables: `goals`, `employment`, `income`, `assets`, `liabilities`, `protection_policies`, `pension_schemes` follow similar FK patterns.)*

---

### 4. Business Logic  

#### 4.1 Onboarding Session Lifecycle  
1. **Create**: Advisor creates session → system generates invite link with JWT  
2. **Pre-fill**: On load, system checks BIS CRM for `crm_id` → pre-fills known fields  
3. **Auto-save**: Every `PATCH /clients/{id}` triggers 60s debounced DB write  
4. **OCR**: On doc upload, enqueue to `ocr-processor` queue → call Google Document AI → store in `document_uploads.ocr_extracted_data`  
5. **KYC**: On ID/proof upload, call Onfido API → await webhook → update `kyc_verifications`  
6. **Needs Analysis**: On any financial data change, invoke `NeedsAnalysisEngine.calculate(client_id)` → update `needs_analysis`  
7. **E-Sign**: After KYC verified + fact-find complete, call DocuSign → await webhook → mark `status = "Completed"`  
8. **CRM Sync**: On e-sign completion, push full payload to BIS via REST  
9. **Report**: On demand, render HTML template → Puppeteer → store PDF in S3 → return presigned URL  

#### 4.2 Needs Analysis Engine (Core Logic)  
```ts
// src/services/needs-analysis.service.ts
export class NeedsAnalysisService {
  async calculate(clientId: string): Promise<NeedsAnalysisResult> {
    const client = await this.clientRepo.findOne(clientId);
    const [liabilities, assets, income, policies] = await Promise.all([
      this.liabilityRepo.findByClient(clientId),
      this.assetRepo.findByClient(clientId),
      this.incomeRepo.findByClient(clientId),
      this.policyRepo.findByClient(clientId)
    ]);

    // Life cover gap = Total debts + Funeral costs + Education - Existing cover
    const totalDebts = liabilities.reduce((sum, l) => sum + l.balance, 0);
    const existingCover = policies.reduce((sum, p) => sum + p.life_cover, 0);
    const lifeCoverGap = Math.max(0, totalDebts + 15000 - existingCover);

    // Retirement shortfall = (Target income * years) - (Pensions + Investments)
    const targetIncome = income.reduce((sum, i) => sum + i.annual_amount, 0) * 0.7;
    const pensionValue = pensionSchemes.reduce((sum, p) => sum + p.current_value, 0);
    const retirementShortfall = Math.max(0, (targetIncome * 20) - pensionValue);

    return { lifeCoverGap, retirementShortfall };
  }
}
```

---

### 5. Security  

#### Authentication  
- **Clients**: Short-lived JWT (15 min) via magic link (email)  
- **Staff (Advisor/Admin/Compliance)**: Auth0 with MFA; JWT (1h) + refresh token  
- **Webhooks**: Signature verification (HMAC-SHA256) using shared secret  

#### Authorization  
- **Row-Level Security (RLS)** in PostgreSQL:  
  ```sql
  CREATE POLICY client_access_policy ON clients
  USING (
    (client_id IN (SELECT client_id FROM advisor_clients WHERE advisor_id = current_user_id()))
    OR (created_by = current_user_id())
  );
  ```
- **Role-Based Access Control (RBAC)** in NestJS guards:  
  ```ts
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Advisor', 'Admin')
  @Patch(':id')
  updateClient() { ... }
  ```

#### Data Protection  
- PPS numbers encrypted with AWS KMS (via `@aws-sdk/client-kms`)  
- All uploads stored in S3 with `AES256` server-side encryption  
- Audit logs written to immutable `audit_logs` table on every write

---

### 6. Performance  

| Area | Strategy |
|------|--------|
| **Database** | - Indexes on `client_id`, `status`, `created_at`<br>- Connection pooling (PgBouncer)<br>- Read replicas for analytics |
| **OCR** | - Async queue (SQS/RabbitMQ) to decouple upload from processing<br>- Cache Document AI results by file hash |
| **Needs Analysis** | - Memoize last result; recalc only on relevant field changes<br>- Limit to <5s via timeout |
| **PDF Generation** | - Pre-warm Puppeteer browser pool<br>- Cache static assets (logos, CSS) |
| **Caching** | - Redis for session state, pre-filled CRM data<br>- TTL: 10 min for client sessions |

---

### 7. Code Examples  

#### 7.1 Handle Onfido Webhook (KYC Verification)  
```ts
// src/controllers/webhooks.controller.ts
@Post('webhooks/onfido')
@Public()
async handleOnfidoWebhook(@Body() payload: OnfidoWebhookDto, @Headers('webhook-signature') sig: string) {
  if (!verifyHmacSignature(sig, payload, process.env.ONFIDO_WEBHOOK_SECRET)) {
    throw new UnauthorizedException('Invalid signature');
  }

  const { resource_type, resource_id, status } = payload;
  if (resource_type !== 'check' || status !== 'complete') return;

  const check = await this.onfidoService.getCheck(resource_id);
  const clientId = this.extractClientIdFromCheck(check); // from applicant_id metadata

  await this.kycRepo.update(clientId, {
    verified: check.result === 'clear',
    aml_risk_level: check.risk_level,
    verified_at: new Date(),
    idv_provider_response: check
  });

  // Trigger advisor alert if verified
  if (check.result === 'clear') {
    this.alertService.notifyAdvisor(clientId, 'KYC verified');
  }
}
```

#### 7.2 Generate PDF Report  
```ts
// src/services/report.service.ts
async generateReport(clientId: string): Promise<string> {
  const data = await this.reportDataAssembler.assemble(clientId);
  const html = await this.templateEngine.render('needs-analysis.hbs', data);
  
  const browser = await this.puppeteerService.getBrowser();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  
  const pdfBuffer = await page.pdf({ format: 'A4', printBackground: true });
  await page.close();

  const key = `reports/${clientId}/needs-analysis-${Date.now()}.pdf`;
  await this.s3Service.upload(key, pdfBuffer, 'application/pdf');
  return this.s3Service.getPresignedUrl(key, 3600); // 1-hour URL
}
```

#### 7.3 CRM Sync to BIS  
```ts
// src/services/crm-sync.service.ts
async syncToBis(clientId: string): Promise<void> {
  const payload = await this.crmMapper.toBisFormat(clientId);
  const response = await fetch('https://bis.ppfs.ie/api/v1/clients', {
    method: 'POST',
    headers: { 
      'Authorization': `Bearer ${process.env.BIS_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    this.logger.error(`CRM sync failed for ${clientId}: ${response.status}`);
    throw new HttpException('CRM sync failed', 502);
  }

  const bisData = await response.json();
  await this.clientRepo.update(clientId, { crm_id: bisData.id });
}
```

---  
*Implementation aligns with PPFS MVP Spec v1.1 (April 2025). All third-party integrations require EU data residency and GDPR-compliant DPAs.*