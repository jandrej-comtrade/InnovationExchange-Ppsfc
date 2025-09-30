# PPFS Digital Client Onboarding System  
## Project Status Tracking Template  

**Based on**: `Comprehensive MVP Merged_VB_JA_.md` (v1.1, April 2025)  
**Scope**: Retail client onboarding MVP (Individual & Joint)  

---

### 1. Implementation Phases  

| Phase | Key Features | Duration Estimate |
|------|--------------|-------------------|
| **Phase 1: Core Onboarding Engine** | - Guided fact-find UI (mirroring `Factfind-2-clients.pdf`)<br>- Single-source client profile<br>- Auto-save (60s), session timeout (30m), 90-day retention<br>- Joint client support (Client A / Client B / Household tabs) | 6 weeks |
| **Phase 2: Document & Compliance Layer** | - Document uploader (ID, proof of address, policies, pensions)<br>- OCR integration (Google Doc AI / Azure Form Recognizer)<br>- IDV/KYC integration (Onfido/Jumio/Trulioo + liveness)<br>- Risk-based triggers (source of funds, enhanced due diligence) | 4 weeks |
| **Phase 3: Financial Engine & Reporting** | - Real-time needs analysis engine (life cover gap, income protection, retirement shortfall)<br>- Configurable house views (inflation, returns)<br>- PDF report generator (“Your Financial Needs Analysis – [Client Name(s)]”)<br>- Preliminary recommendations workflow | 5 weeks |
| **Phase 4: Integration & Finalization** | - E-signature (DocuSign/Adobe Sign) for 4 consents<br>- Bi-directional CRM sync with BIS<br>- Advisor dashboard (pipeline, alerts)<br>- Management analytics (completion rate, drop-off, AML success) | 3 weeks |

---

### 2. Milestone Checklist  

✅ **M1: Onboarding UI Complete**  
- [ ] All sections from `Factfind-2-clients.pdf` implemented (Personal, Dependents, Employment, Income, Expenses, Assets, Liabilities, Protection, Pensions, Goals, Estate Planning)  
- [ ] Dynamic field logic (show/hide based on client type, employment, etc.)  
- [ ] Joint client tabbed interface (Client A / Client B / Household)  
- [ ] Auto-save and session management working  

✅ **M2: Document & KYC Pipeline Live**  
- [ ] Clients can upload ID, proof of address, policy/pension docs  
- [ ] OCR extracts: insurer, policy number, sum insured, premium, term, maturity  
- [ ] Admins can review/correct OCR output  
- [ ] KYC status shows: *Pending / Verified / Escalated*  
- [ ] Liveness check and risk-based triggers functional  

✅ **M3: Needs Analysis & Report Ready**  
- [ ] Real-time gap calculations: life cover, income protection, retirement  
- [ ] Configurable house view assumptions (via System Admin)  
- [ ] Branded PDF report generated with charts and plain-language next steps  
- [ ] Advisor can draft/share product recommendations  

✅ **M4: End-to-End MVP Validated**  
- [ ] E-signature workflow for 4 required documents  
- [ ] CRM sync: pre-fill on start, push on e-sign completion  
- [ ] Advisor dashboard shows pipeline and real-time alerts  
- [ ] Management dashboard shows KPIs (completion rate, drop-off, AML success)  
- [ ] All data stored in EU (AWS eu-west-1 / Azure Ireland) with GDPR compliance  

---

### 3. Testing Criteria  

| Feature Area | Test Scenarios |
|-------------|----------------|
| **Onboarding Flow** | - Complete individual onboarding in ≤45 min<br>- Switch between Client A/B/Household tabs without data loss<br>- Auto-save recovers after browser refresh<br>- Inactivity timeout logs user out after 30 min |
| **OCR & KYC** | - Upload life policy → verify extracted fields match source<br>- Upload blurry ID → system flags for admin review<br>- Non-EU resident triggers enhanced due diligence form<br>- Liveness check fails → allow 2 retries before escalation |
| **Needs Analysis** | - Add €500k mortgage → life cover gap increases by €500k<br>- Add dependent → education funding gap appears<br>- Change retirement age → retirement shortfall recalculates instantly<br>- House view change (e.g., inflation rate) affects all clients |
| **E-Sign & CRM** | - Client signs all 4 documents → status = “Completed”<br>- CRM receives full payload on e-sign completion<br>- Existing client pre-filled from BIS on session start<br>- Failed CRM sync retries hourly for 24h |
| **Security & Compliance** | - PPS number encrypted at rest<br>- Staff access requires MFA<br>- Audit log captures all field changes (user, old/new value, timestamp)<br>- Data never leaves EU region |
| **Performance** | - Page load <2s on 3G mobile<br>- OCR processing <15s per document<br>- Needs analysis <5s after data change<br>- 99.5% uptime during business hours |

---

### 4. Deployment Stages  

| Stage | Activities | Success Criteria |
|------|------------|------------------|
| **Stage 1: Internal QA Environment** | - Deploy to isolated AWS eu-west-1/Azure Ireland sandbox<br>- Seed with test client data<br>- Execute full test suite (see Section 3) | - 100% test pass rate<br>- No PII in logs<br>- All third-party DPAs in place |
| **Stage 2: UAT with Advisors** | - Invite 5 PPFS advisors + 10 test clients (individual + joint)<br>- Validate end-to-end flow: invite → complete → e-sign → report<br>- Collect feedback on usability and gaps | - Avg. onboarding time ≤45 min<br>- CSAT ≥4.5/5<br>- Zero critical bugs |
| **Stage 3: Staged Production Rollout** | - Week 1: 10% of new clients (opt-in)<br>- Week 2: 50% of new clients<br>- Week 3: 100% of new retail clients<br>- Monitor dashboards: drop-off rate, OCR accuracy, CRM sync success | - Client drop-off <15%<br>- OCR accuracy ≥85%<br>- CRM sync success = 100% |
| **Stage 4: Full Production & Handover** | - Decommission paper fact-find for retail clients<br>- Train support staff on admin functions (OCR correction, e-sign resend)<br>- Hand over to BAU operations team | - Paper usage reduction ≥90%<br>- Advisor time saved ≥2 hrs/client<br>- Immutable audit logs retained for 7 years |

---  
*Template aligned with PPFS MVP Spec v1.1. All deliverables scoped to retail onboarding only.*