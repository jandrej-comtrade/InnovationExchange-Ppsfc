import { ClientProfile } from './client-profile.entity';
import { KycVerification } from './kyc-verification.entity';
import { DocumentUpload } from './document-upload.entity';
import { NeedsAnalysis } from './needs-analysis.entity';
import { Goal } from './goal.entity';
import { Employment } from './employment.entity';
import { Income } from './income.entity';
import { Asset } from './asset.entity';
import { Liability } from './liability.entity';
import { ProtectionPolicy } from './protection-policy.entity';
import { PensionScheme } from './pension-scheme.entity';
export declare enum ClientType {
    INDIVIDUAL = "Individual",
    JOINT = "Joint"
}
export declare enum ClientStatus {
    DRAFT = "Draft",
    IN_PROGRESS = "InProgress",
    AWAITING_SIGNATURE = "AwaitingSignature",
    COMPLETED = "Completed",
    EXPIRED = "Expired"
}
export declare class Client {
    id: string;
    crmId: string;
    clientType: ClientType;
    status: ClientStatus;
    primaryEmail: string;
    secondaryEmail: string;
    sessionToken: string;
    sessionExpiry: Date;
    lastActivity: Date;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    profiles: ClientProfile[];
    kycVerification: KycVerification;
    documents: DocumentUpload[];
    needsAnalyses: NeedsAnalysis[];
    goals: Goal[];
    employments: Employment[];
    incomes: Income[];
    assets: Asset[];
    liabilities: Liability[];
    protectionPolicies: ProtectionPolicy[];
    pensionSchemes: PensionScheme[];
}
