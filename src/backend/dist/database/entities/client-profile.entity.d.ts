import { Client } from './client.entity';
export declare enum ClientRole {
    PRIMARY = "Primary",
    SECONDARY = "Secondary"
}
export declare enum TaxResidency {
    IRELAND = "Ireland",
    OTHER = "Other"
}
export declare enum HealthStatus {
    EXCELLENT = "Excellent",
    GOOD = "Good",
    FAIR = "Fair",
    POOR = "Poor",
    PRE_EXISTING = "Pre-existing conditions"
}
export declare class ClientProfile {
    id: string;
    clientId: string;
    role: ClientRole;
    firstName: string;
    surname: string;
    dateOfBirth: Date;
    ppsNumber: string;
    email: string;
    mobile: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    county: string;
    eircode: string;
    country: string;
    taxResidency: TaxResidency;
    isSmoker: boolean;
    healthStatus: HealthStatus;
    healthConditions: string;
    createdAt: Date;
    updatedAt: Date;
    client: Client;
}
