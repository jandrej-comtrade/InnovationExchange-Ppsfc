import { Client } from './client.entity';
export declare enum PensionType {
    DEFINED_CONTRIBUTION = "Defined Contribution",
    DEFINED_BENEFIT = "Defined Benefit",
    PERSONAL_PENSION = "Personal Pension",
    PRSA = "PRSA",
    AVC = "AVC",
    OTHER = "Other"
}
export declare enum PensionStatus {
    ACTIVE = "Active",
    DEFERRED = "Deferred",
    PAID_UP = "Paid Up",
    TRANSFERRED = "Transferred",
    MATURED = "Matured"
}
export declare class PensionScheme {
    id: string;
    clientId: string;
    type: PensionType;
    status: PensionStatus;
    schemeName: string;
    provider: string;
    policyNumber: string;
    currentValue: number;
    annualContribution: number;
    monthlyContribution: number;
    employerContribution: number;
    employeeContribution: number;
    startDate: Date;
    retirementAge: number;
    isTransferable: boolean;
    isPortable: boolean;
    guaranteedBenefits: number;
    projectedBenefits: number;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
    client: Client;
}
