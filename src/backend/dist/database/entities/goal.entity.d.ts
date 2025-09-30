import { Client } from './client.entity';
export declare enum GoalType {
    RETIREMENT = "Retirement",
    EDUCATION = "Education",
    PROPERTY = "Property",
    EMERGENCY_FUND = "Emergency Fund",
    DEBT_REDUCTION = "Debt Reduction",
    INVESTMENT = "Investment",
    OTHER = "Other"
}
export declare enum GoalPriority {
    HIGH = "High",
    MEDIUM = "Medium",
    LOW = "Low"
}
export declare class Goal {
    id: string;
    clientId: string;
    type: GoalType;
    description: string;
    targetAmount: number;
    currentAmount: number;
    targetDate: Date;
    priority: GoalPriority;
    monthlyContribution: number;
    isAchieved: boolean;
    achievedAt: Date;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
    client: Client;
}
