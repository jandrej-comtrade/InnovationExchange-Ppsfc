import { Client } from './client.entity';
export declare class NeedsAnalysis {
    id: string;
    clientId: string;
    lifeCoverGap: number;
    incomeProtectionGap: number;
    retirementShortfall: number;
    totalAssets: number;
    totalLiabilities: number;
    netWorth: number;
    totalAnnualIncome: number;
    totalAnnualExpenses: number;
    disposableIncome: number;
    emergencyFundAdequacy: number;
    assumptions: any;
    recommendations: any[];
    riskScore: number;
    version: number;
    generatedAt: Date;
    updatedAt: Date;
    client: Client;
}
