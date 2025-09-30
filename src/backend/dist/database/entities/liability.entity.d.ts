import { Client } from './client.entity';
export declare enum LiabilityType {
    MORTGAGE = "Mortgage",
    PERSONAL_LOAN = "Personal Loan",
    CREDIT_CARD = "Credit Card",
    CAR_LOAN = "Car Loan",
    STUDENT_LOAN = "Student Loan",
    BUSINESS_LOAN = "Business Loan",
    OTHER = "Other"
}
export declare enum LiabilityOwnership {
    SOLE = "Sole",
    JOINT = "Joint",
    SHARED = "Shared"
}
export declare class Liability {
    id: string;
    clientId: string;
    type: LiabilityType;
    description: string;
    outstandingBalance: number;
    originalAmount: number;
    ownership: LiabilityOwnership;
    interestRate: number;
    monthlyPayment: number;
    lender: string;
    accountNumber: string;
    startDate: Date;
    endDate: Date;
    isSecured: boolean;
    securedPropertyAddress: string;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
    client: Client;
}
