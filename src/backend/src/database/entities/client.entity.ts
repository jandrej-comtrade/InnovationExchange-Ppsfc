import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  OneToOne,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { ClientProfile } from './client-profile.entity';
import { KycVerification } from './kyc-verification.entity';
import { DocumentUpload } from './document-upload.entity';
import { NeedsAnalysis } from './needs-analysis.entity';
import { Goal } from './goal.entity';
import { Employment } from './employment.entity';
import { Income } from './income.entity';
import { Asset } from './asset.entity';
import { Liability } from './liability.entity';
import { ProtectionPolicy } from './protection-policy.entity';
import { PensionScheme } from './pension-scheme.entity';

export enum ClientType {
  INDIVIDUAL = 'Individual',
  JOINT = 'Joint',
}

export enum ClientStatus {
  DRAFT = 'Draft',
  IN_PROGRESS = 'InProgress',
  AWAITING_SIGNATURE = 'AwaitingSignature',
  COMPLETED = 'Completed',
  EXPIRED = 'Expired',
}

@Entity('clients')
export class Client {
  @ApiProperty({ description: 'Unique client session ID' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'BIS CRM external ID' })
  @Column({ type: 'varchar', nullable: true, name: 'crm_id' })
  crmId: string;

  @ApiProperty({ description: 'Client type (Individual or Joint)', enum: ClientType })
  @Column({ type: 'enum', enum: ClientType, name: 'client_type' })
  clientType: ClientType;

  @ApiProperty({ description: 'Client status', enum: ClientStatus })
  @Column({ type: 'enum', enum: ClientStatus, default: ClientStatus.DRAFT })
  status: ClientStatus;

  @ApiProperty({ description: 'Primary client email' })
  @Column({ type: 'varchar', length: 255, name: 'primary_email' })
  primaryEmail: string;

  @ApiProperty({ description: 'Secondary client email (for joint clients)', required: false })
  @Column({ type: 'varchar', length: 255, nullable: true, name: 'secondary_email' })
  secondaryEmail: string;

  @ApiProperty({ description: 'Session token for client access' })
  @Column({ type: 'varchar', length: 500, nullable: true, name: 'session_token' })
  sessionToken: string;

  @ApiProperty({ description: 'Session expiry timestamp' })
  @Column({ type: 'timestamp', nullable: true, name: 'session_expiry' })
  sessionExpiry: Date;

  @ApiProperty({ description: 'Last activity timestamp' })
  @Column({ type: 'timestamp', nullable: true, name: 'last_activity' })
  lastActivity: Date;

  @ApiProperty({ description: 'Advisor who created the session' })
  @Column({ type: 'varchar', length: 255, name: 'created_by' })
  createdBy: string;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Relationships
  @OneToMany(() => ClientProfile, (profile) => profile.client)
  profiles: ClientProfile[];

  @OneToOne(() => KycVerification, (kyc) => kyc.client)
  kycVerification: KycVerification;

  @OneToMany(() => DocumentUpload, (document) => document.client)
  documents: DocumentUpload[];

  @OneToMany(() => NeedsAnalysis, (analysis) => analysis.client)
  needsAnalyses: NeedsAnalysis[];

  @OneToMany(() => Goal, (goal) => goal.client)
  goals: Goal[];

  @OneToMany(() => Employment, (employment) => employment.client)
  employments: Employment[];

  @OneToMany(() => Income, (income) => income.client)
  incomes: Income[];

  @OneToMany(() => Asset, (asset) => asset.client)
  assets: Asset[];

  @OneToMany(() => Liability, (liability) => liability.client)
  liabilities: Liability[];

  @OneToMany(() => ProtectionPolicy, (policy) => policy.client)
  protectionPolicies: ProtectionPolicy[];

  @OneToMany(() => PensionScheme, (pension) => pension.client)
  pensionSchemes: PensionScheme[];
}

