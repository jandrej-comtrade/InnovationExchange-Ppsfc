# PPFS Digital Client Onboarding System  
## Frontend Implementation Guide  

**Based on**:  
- `Comprehensive MVP Merged_VB_JA_.md` (v1.1, April 2025)  
- `Factfind-2-clients.pdf` (source of truth for data fields and sections)  

---

### 1. Component Structure  

The UI must mirror the paper fact-find structure while enabling dynamic logic, joint-client support, and real-time validation. Build reusable, atomic components organized by domain.

#### Core Component Categories  

| Category | Components | Purpose |
|--------|-----------|--------|
| **Layout** | `OnboardingLayout`, `SectionTabs`, `ProgressTracker` | Global structure, navigation, progress |
| **Client Type** | `ClientTypeSelector`, `JointClientInvite` | Choose Individual/Joint; invite spouse |
| **Personal Details** | `PersonalDetailsForm`, `AddressFields`, `PPSField` | Capture name, DOB, PPS, contact, address |
| **Dependents** | `DependentList`, `DependentForm` | Add/edit dependents with education/inheritance flags |
| **Employment** | `EmploymentSection`, `EmploymentForm` (repeatable ×4) | Capture employer, income, pension, death-in-service |
| **Income** | `IncomeSection`, `IncomeForm` (repeatable ×4 per type) | Annual income, cessation-on-illness toggle |
| **Expenses** | `ExpenseForm`, `TotalExpenseCalculator` | Itemized or lump-sum expenses |
| **Assets** | `AssetSection`, `AssetForm` (repeatable ×7 per type) | Cash, property, equities, etc. |
| **Liabilities** | `LiabilitySection`, `LiabilityForm` (repeatable ×7 per type) | Mortgages, loans, credit cards |
| **Protection** | `ProtectionPolicyForm`, `DeathInServiceForm`, `IncomeProtectionForm` | Existing cover details |
| **Pensions** | `PensionSchemeForm`, `RetirementCalculator` | Funded schemes, contributions, retirement goals |
| **Goals & Planning** | `GoalForm`, `FutureEventForm`, `EstatePlanningForm` | Financial goals, life events, wills |
| **Documents** | `DocumentUploader`, `OcrReviewPanel` | Upload ID, proof of address, policies; review OCR |
| **KYC/AML** | `KycStatusBadge`, `EnhancedDueDiligenceForm` | Show verification status; collect source of funds |
| **Needs Analysis** | `GapAnalysisCard`, `RecommendationCard`, `ReportPreview` | Display life/retirement gaps; generate PDF |
| **E-Signature** | `EsignConsentList`, `EsignModal` | List docs to sign; embed DocuSign |
| **Shared** | `ConditionalField`, `CurrencyInput`, `YesNoToggle`, `DatePicker` | Reusable field types |

#### Example: `PersonalDetailsForm` (React + TypeScript)  
```tsx
// src/components/forms/PersonalDetailsForm.tsx
import { useFormContext } from 'react-hook-form';
import { TextField, Select, MenuItem, FormControlLabel, Checkbox } from '@mui/material';

interface PersonalDetailsFormProps {
  clientRole: 'Primary' | 'Secondary';
}

export const PersonalDetailsForm = ({ clientRole }: PersonalDetailsFormProps) => {
  const { register, control, watch } = useFormContext();
  const prefix = clientRole === 'Primary' ? 'client1' : 'client2';

  return (
    <div className="personal-details-section">
      <h3>{clientRole === 'Primary' ? 'Client 1' : 'Client 2'}</h3>
      
      <TextField label="First Name" {...register(`${prefix}.firstName`)} fullWidth />
      <TextField label="Surname" {...register(`${prefix}.surname`)} fullWidth />
      <TextField label="Date of Birth" type="date" {...register(`${prefix}.dob`)} InputLabelProps={{ shrink: true }} />
      <TextField label="PPS Number" {...register(`${prefix}.ppsNumber`)} fullWidth />
      
      <Select label="Tax Residency" {...register(`${prefix}.taxResidency`)}>
        <MenuItem value="Ireland">Ireland</MenuItem>
        <MenuItem value="Other">Other</MenuItem>
      </Select>

      <FormControlLabel
        control={<Checkbox {...register(`${prefix}.smoker`)} />}
        label="Smoker"
      />
      <TextField label="Health Status" {...register(`${prefix}.healthStatus`)} fullWidth />
    </div>
  );
};
```

---

### 2. State Management  

#### Strategy  
- **Form State**: `react-hook-form` + `Yup` for validation (supports nested objects, arrays, and dynamic fields)  
- **Global State**: React Context for onboarding session metadata (e.g., `clientType`, `crmId`, `kycStatus`)  
- **Real-Time Sync**: Debounced auto-save (60s) via `useEffect` + API call  
- **Joint Client**: Store data in a normalized structure:  
  ```ts
  {
    clientType: 'Joint',
    clients: {
      primary: { /* PersonalDetails, Employment, etc. */ },
      secondary: { /* PersonalDetails, Employment, etc. */ }
    },
    household: {
      goals: [],
      dependents: [],
      jointAssets: [],
      jointLiabilities: []
    }
  }
  ```

#### Auto-Save Hook  
```tsx
// src/hooks/useAutoSave.ts
import { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';

export const useAutoSave = (
  form: UseFormReturn,
  onSave: (data: any) => Promise<void>,
  intervalMs = 60000
) => {
  useEffect(() => {
    const { watch } = form;
    const subscription = watch(() => {
      const timeout = setTimeout(() => {
        const data = form.getValues();
        if (data.clientId) onSave(data);
      }, intervalMs);
      return () => clearTimeout(timeout);
    });
    return () => subscription.unsubscribe();
  }, [form, onSave, intervalMs]);
};
```

#### Conditional Rendering Logic  
Use `useWatch` to show/hide fields based on selections:  
```tsx
const employmentType = useWatch({ name: 'employmentType' });
{employmentType === 'Self-Employed' && (
  <TextField label="Business Name" {...register('businessName')} />
)}
```

---

### 3. UI/UX Guidelines  

#### Design System  
- **Framework**: Material UI (MUI) with custom PPFS theme  
- **Colors**: Primary = PPFS brand blue (`#003366`), Secondary = green (`#2E8B57`)  
- **Typography**:  
  - Headings: `font-family: 'Helvetica Neue', Arial, sans-serif`  
  - Body: 16px, line-height 1.5  
- **Spacing**: 8px baseline grid  
- **Accessibility**:  
  - WCAG 2.1 AA compliant  
  - All form fields have associated `<label>`  
  - Color contrast ≥ 4.5:1  
  - Keyboard navigable  

#### Joint Client UX  
- **Tabs**: Use MUI `Tabs` for `Client A` / `Client B` / `Household`  
- **Shared Fields**:  
  - Goals, Dependents, Joint Assets/Liabilities appear only in `Household` tab  
  - Employment, Income, Health appear only in individual tabs  
- **Visual Cues**:  
  - Gray out non-editable fields for spouse  
  - “Invite Spouse” CTA in joint sessions  

#### Form Validation  
- **Real-Time**: Show errors on blur  
- **Required Fields**: Mark with `*`  
- **PPS Validation**: Irish format (`7 digits + 1 letter`, e.g., `1234567A`)  
- **Currency Inputs**: Format as `€1,250.00` on blur  

#### Responsiveness  
- **Mobile-First PWA**:  
  - Single-column layout on mobile  
  - Collapsible sections  
  - Large tap targets (min 48×48px)  
- **Desktop**: Multi-column for side-by-side client views (joint)  

---

### 4. Page Layouts  

#### Key Screens  

| Screen | Route | Description |
|-------|------|------------|
| **Client Type Selection** | `/onboard/start` | Choose Individual/Joint; enter email(s) |
| **Fact-Find Dashboard** | `/onboard/:id` | Tabbed layout: Personal, Employment, Income, etc. |
| **Document Upload** | `/onboard/:id/documents` | Upload ID, proof of address, policies |
| **OCR Review** | `/onboard/:id/ocr-review` | Admin-only: correct extracted fields |
| **KYC Status** | `/onboard/:id/kyc` | Show verification status; collect source of funds if needed |
| **Needs Analysis** | `/onboard/:id/analysis` | Visual gap analysis + recommendations |
| **E-Signature** | `/onboard/:id/esign` | List of 4 consents; embedded DocuSign |
| **Report Preview** | `/onboard/:id/report` | View/download PDF report |
| **Advisor Pipeline** | `/advisor/pipeline` | Cards: Invited → In Progress → Complete |

#### Fact-Find Dashboard Layout (Joint Client)  
```tsx
// src/pages/FactFindDashboard.tsx
import { Tabs, Tab } from '@mui/material';
import { PersonalDetailsForm, EmploymentSection, GoalForm } from '../components';

export const FactFindDashboard = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <OnboardingLayout>
      <ProgressTracker currentStep={activeTab} totalSteps={3} />
      
      <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)}>
        <Tab label="Client 1" />
        <Tab label="Client 2" />
        <Tab label="Household" />
      </Tabs>

      {activeTab === 0 && (
        <>
          <PersonalDetailsForm clientRole="Primary" />
          <EmploymentSection clientRole="Primary" />
          <IncomeSection clientRole="Primary" />
        </>
      )}

      {activeTab === 1 && (
        <>
          <PersonalDetailsForm clientRole="Secondary" />
          <EmploymentSection clientRole="Secondary" />
          <IncomeSection clientRole="Secondary" />
        </>
      )}

      {activeTab === 2 && (
        <>
          <GoalForm />
          <DependentList />
          <AssetSection owner="Joint" />
          <LiabilitySection owner="Joint" />
        </>
      )}
    </OnboardingLayout>
  );
};
```

#### Needs Analysis Screen  
- **Visuals**:  
  - Bar chart: `Assets vs. Liabilities` (Chart.js)  
  - Pie chart: `Income vs. Expenses`  
  - Gap cards:  
    ```tsx
    <GapAnalysisCard
      title="Life Cover Gap"
      current={250000}
      needed={500000}
      gap={250000}
      currency="€"
    />
    ```
- **Recommendations**:  
  - Auto-suggested products (e.g., “Level Term Life: €500k, 25 yrs”)  
  - “Share with Client” button for advisors  

#### E-Signature Flow  
1. Display checklist of 4 documents:  
   - Terms of Business  
   - Consent to Contact  
   - Letter of Authority  
   - Client Declaration  
2. On “Sign All”, open DocuSign embedded signing via iframe  
3. On completion, redirect to Report Preview  

---

### Appendix: Field Mapping from `Factfind-2-clients.pdf`  

| Paper Section | Frontend Component | Max Repeats |
|--------------|-------------------|------------|
| Personal Details | `PersonalDetailsForm` | 2 (Primary/Secondary) |
| Dependents | `DependentForm` | 7 |
| Employment | `EmploymentForm` | 4 per client |
| Income | `IncomeForm` | 4 per type (Rental: 10) |
| Expenses | `ExpenseForm` | N/A (lump sum or itemized) |
| Assets | `AssetForm` | 7 per type (Family Home: 1) |
| Liabilities | `LiabilityForm` | 7 per type (Mortgage: 1) |
| Protection Policies | `ProtectionPolicyForm` | Unlimited |
| Pensions | `PensionSchemeForm` | Unlimited |
| Goals | `GoalForm` | Unlimited |
| Future Events | `FutureEventForm` | Unlimited |

> **Note**: All repeatable sections must include “+ Add Another” button and “Delete” icon per item.

---  
*This guide ensures full alignment with PPFS’s paper fact-find while enabling a modern, responsive, and compliant digital experience.*