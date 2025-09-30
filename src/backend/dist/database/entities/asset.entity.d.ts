import { Client } from './client.entity';
export declare enum AssetType {
    CASH = "Cash",
    SAVINGS = "Savings",
    INVESTMENTS = "Investments",
    PROPERTY = "Property",
    VEHICLE = "Vehicle",
    PENSION = "Pension",
    OTHER = "Other"
}
export declare enum AssetOwnership {
    SOLE = "Sole",
    JOINT = "Joint",
    SHARED = "Shared"
}
export declare class Asset {
    id: string;
    clientId: string;
    type: AssetType;
    description: string;
    currentValue: number;
    originalCost: number;
    ownership: AssetOwnership;
    isLiquid: boolean;
    annualGrowthRate: number;
    institution: string;
    accountNumber: string;
    purchaseDate: Date;
    maturityDate: Date;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
    client: Client;
}
