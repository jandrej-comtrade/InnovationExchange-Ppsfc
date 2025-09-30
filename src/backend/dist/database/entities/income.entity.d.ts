import { Client } from './client.entity';
export declare enum IncomeType {
    SALARY = "Salary",
    BONUS = "Bonus",
    COMMISSION = "Commission",
    RENTAL = "Rental",
    INVESTMENT = "Investment",
    PENSION = "Pension",
    BENEFITS = "Benefits",
    OTHER = "Other"
}
export declare class Income {
    id: string;
    clientId: string;
    type: IncomeType;
    description: string;
    annualAmount: number;
    monthlyAmount: number;
    isRegular: boolean;
    cessationOnIllness: boolean;
    startDate: Date;
    endDate: Date;
    isCurrent: boolean;
    source: string;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
    client: Client;
}
