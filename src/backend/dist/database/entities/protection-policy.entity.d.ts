import { Client } from './client.entity';
export declare enum PolicyType {
    LIFE_INSURANCE = "Life Insurance",
    ILLNESS_INSURANCE = "Illness Insurance",
    INCOME_PROTECTION = "Income Protection",
    CRITICAL_ILLNESS = "Critical Illness",
    DISABILITY = "Disability",
    OTHER = "Other"
}
export declare enum PolicyStatus {
    ACTIVE = "Active",
    LAPSED = "Lapsed",
    SURRENDERED = "Surrendered",
    MATURED = "Matured",
    CANCELLED = "Cancelled"
}
export declare class ProtectionPolicy {
    id: string;
    clientId: string;
    type: PolicyType;
    status: PolicyStatus;
    insurer: string;
    policyNumber: string;
    sumInsured: number;
    annualPremium: number;
    monthlyPremium: number;
    term: number;
    startDate: Date;
    maturityDate: Date;
    isRenewable: boolean;
    isConvertible: boolean;
    beneficiary: string;
    beneficiaryRelationship: string;
    isAssigned: boolean;
    assignmentDetails: string;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
    client: Client;
}
