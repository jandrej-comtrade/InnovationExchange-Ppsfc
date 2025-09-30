import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { KycVerification } from '../database/entities/kyc-verification.entity';

@Injectable()
export class KycService {
  constructor(
    @InjectRepository(KycVerification)
    private readonly kycRepository: Repository<KycVerification>,
  ) {}

  async findAll(): Promise<KycVerification[]> {
    return this.kycRepository.find();
  }

  async findOne(clientId: string): Promise<KycVerification> {
    return this.kycRepository.findOne({ where: { clientId } });
  }
}





