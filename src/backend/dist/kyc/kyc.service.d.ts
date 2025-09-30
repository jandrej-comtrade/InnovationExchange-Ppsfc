import { Repository } from 'typeorm';
import { KycVerification } from '../database/entities/kyc-verification.entity';
export declare class KycService {
    private readonly kycRepository;
    constructor(kycRepository: Repository<KycVerification>);
    findAll(): Promise<KycVerification[]>;
    findOne(clientId: string): Promise<KycVerification>;
}
