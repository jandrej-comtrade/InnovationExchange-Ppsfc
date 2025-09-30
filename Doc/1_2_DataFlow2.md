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