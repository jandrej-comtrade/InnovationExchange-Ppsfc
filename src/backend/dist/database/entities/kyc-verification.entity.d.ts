import { Client } from './client.entity';
export declare enum AmlRiskLevel {
    LOW = "Low",
    MEDIUM = "Medium",
    HIGH = "High"
}
export declare enum KycStatus {
    PENDING = "Pending",
    VERIFIED = "Verified",
    FAILED = "Failed",
    ESCALATED = "Escalated"
}
export declare class KycVerification {
    clientId: string;
    idDocumentUrl: string;
    proofOfAddressUrl: string;
    idvProviderResponse: any;
    amlRiskLevel: AmlRiskLevel;
    status: KycStatus;
    verified: boolean;
    verifiedAt: Date;
    livenessCheckPassed: boolean;
    documentMatchScore: number;
    riskFactors: string[];
    enhancedDueDiligenceRequired: boolean;
    sourceOfFundsDeclaration: string;
    complianceNotes: string;
    createdAt: Date;
    updatedAt: Date;
    client: Client;
}
