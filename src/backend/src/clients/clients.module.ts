import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientsController } from './clients.controller';
import { ClientsService } from './clients.service';
import { Client } from '../database/entities/client.entity';
import { ClientProfile } from '../database/entities/client-profile.entity';
import { KycVerification } from '../database/entities/kyc-verification.entity';
import { DocumentUpload } from '../database/entities/document-upload.entity';
import { NeedsAnalysis } from '../database/entities/needs-analysis.entity';
import { Goal } from '../database/entities/goal.entity';
import { Employment } from '../database/entities/employment.entity';
import { Income } from '../database/entities/income.entity';
import { Asset } from '../database/entities/asset.entity';
import { Liability } from '../database/entities/liability.entity';
import { ProtectionPolicy } from '../database/entities/protection-policy.entity';
import { PensionScheme } from '../database/entities/pension-scheme.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Client,
      ClientProfile,
      KycVerification,
      DocumentUpload,
      NeedsAnalysis,
      Goal,
      Employment,
      Income,
      Asset,
      Liability,
      ProtectionPolicy,
      PensionScheme,
    ]),
  ],
  controllers: [ClientsController],
  providers: [ClientsService],
  exports: [ClientsService],
})
export class ClientsModule {}






