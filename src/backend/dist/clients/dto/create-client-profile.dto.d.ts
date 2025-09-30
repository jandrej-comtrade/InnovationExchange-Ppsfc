import { ClientRole, TaxResidency, HealthStatus } from '../../database/entities/client-profile.entity';
export declare class CreateClientProfileDto {
    role: ClientRole;
    firstName: string;
    surname: string;
    dateOfBirth: string;
    ppsNumber: string;
    email: string;
    mobile: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    county: string;
    eircode: string;
    country?: string;
    taxResidency?: TaxResidency;
    isSmoker?: boolean;
    healthStatus?: HealthStatus;
    healthConditions?: string;
}
