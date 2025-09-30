import { Client } from './client.entity';
export declare enum EmploymentType {
    EMPLOYED = "Employed",
    SELF_EMPLOYED = "Self-Employed",
    UNEMPLOYED = "Unemployed",
    RETIRED = "Retired",
    STUDENT = "Student",
    HOMEMAKER = "Homemaker",
    OTHER = "Other"
}
export declare enum EmploymentStatus {
    FULL_TIME = "Full-time",
    PART_TIME = "Part-time",
    CONTRACT = "Contract",
    TEMPORARY = "Temporary",
    CASUAL = "Casual"
}
export declare class Employment {
    id: string;
    clientId: string;
    type: EmploymentType;
    status: EmploymentStatus;
    jobTitle: string;
    companyName: string;
    businessName: string;
    industry: string;
    annualSalary: number;
    startDate: Date;
    endDate: Date;
    isCurrent: boolean;
    pensionSchemeName: string;
    deathInServiceBenefit: number;
    incomeProtectionBenefit: number;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
    client: Client;
}
