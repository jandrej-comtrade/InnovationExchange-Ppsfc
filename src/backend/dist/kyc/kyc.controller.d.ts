import { KycService } from './kyc.service';
export declare class KycController {
    private readonly kycService;
    constructor(kycService: KycService);
    findAll(): Promise<import("../database/entities/kyc-verification.entity").KycVerification[]>;
    findOne(clientId: string): Promise<import("../database/entities/kyc-verification.entity").KycVerification>;
}
