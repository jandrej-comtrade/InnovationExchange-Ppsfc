import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';

// Entities
import { Client } from './entities/client.entity';
import { ClientProfile } from './entities/client-profile.entity';
import { KycVerification } from './entities/kyc-verification.entity';
import { DocumentUpload } from './entities/document-upload.entity';
import { NeedsAnalysis } from './entities/needs-analysis.entity';
import { Goal } from './entities/goal.entity';
import { Employment } from './entities/employment.entity';
import { Income } from './entities/income.entity';
import { Asset } from './entities/asset.entity';
import { Liability } from './entities/liability.entity';
import { ProtectionPolicy } from './entities/protection-policy.entity';
import { PensionScheme } from './entities/pension-scheme.entity';
import { AuditLog } from './entities/audit-log.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST', 'postgres'),
        port: configService.get('DB_PORT', 5432),
        username: configService.get('DB_USERNAME', 'ppfs_user'),
        password: configService.get('DB_PASSWORD', 'ppfs_secure_password_2024'),
        database: configService.get('DB_DATABASE', 'ppfs_onboarding'),
        entities: [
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
          AuditLog,
        ],
        synchronize: false, // Disable auto-sync to avoid schema conflicts
        logging: configService.get('NODE_ENV') === 'development',
        ssl: configService.get('NODE_ENV') === 'production' ? { rejectUnauthorized: false } : false,
        extra: {
          max: 20,
          idleTimeoutMillis: 30000,
          connectionTimeoutMillis: 2000,
        },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [
    {
      provide: 'DATA_SOURCE',
      useFactory: async (configService: ConfigService) => {
        const dataSource = new DataSource({
          type: 'postgres',
          host: configService.get('DB_HOST', 'postgres'),
          port: configService.get('DB_PORT', 5432),
          username: configService.get('DB_USERNAME', 'ppfs_user'),
          password: configService.get('DB_PASSWORD', 'ppfs_secure_password_2024'),
          database: configService.get('DB_DATABASE', 'ppfs_onboarding'),
          entities: [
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
            AuditLog,
          ],
          synchronize: false, // Disable auto-sync to avoid schema conflicts
        });
        return dataSource.initialize();
      },
      inject: [ConfigService],
    },
  ],
  exports: ['DATA_SOURCE'],
})
export class DatabaseModule {}

