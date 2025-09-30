import { Client } from './client.entity';
export declare enum DocumentType {
    ID_DOCUMENT = "ID",
    PROOF_OF_ADDRESS = "ProofOfAddress",
    LIFE_POLICY = "LifePolicy",
    ILLNESS_POLICY = "IllnessPolicy",
    PENSION_STATEMENT = "PensionStatement",
    INVESTMENT_SCHEDULE = "InvestmentSchedule",
    OTHER = "Other"
}
export declare enum DocumentStatus {
    UPLOADED = "Uploaded",
    PROCESSING = "Processing",
    COMPLETED = "Completed",
    FAILED = "Failed",
    REQUIRES_REVIEW = "RequiresReview"
}
export declare class DocumentUpload {
    id: string;
    clientId: string;
    fileUrl: string;
    originalFilename: string;
    fileSize: number;
    mimeType: string;
    documentType: DocumentType;
    status: DocumentStatus;
    ocrExtractedData: any;
    ocrConfidenceScore: number;
    ocrVersion: number;
    ocrVerified: boolean;
    verifiedBy: string;
    verifiedAt: Date;
    adminNotes: string;
    errorMessage: string;
    retryCount: number;
    createdAt: Date;
    updatedAt: Date;
    client: Client;
}
