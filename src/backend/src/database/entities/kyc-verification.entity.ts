import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Client } from './client.entity';

export enum AmlRiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
}

export enum KycStatus {
  PENDING = 'Pending',
  VERIFIED = 'Verified',
  FAILED = 'Failed',
  ESCALATED = 'Escalated',
}

@Entity('kyc_verifications')
export class KycVerification {
  @ApiProperty({ description: 'Client ID (primary key)' })
  @PrimaryGeneratedColumn('uuid')
  clientId: string;

  @ApiProperty({ description: 'ID document URL' })
  @Column({ type: 'varchar', length: 500, nullable: true })
  idDocumentUrl: string;

  @ApiProperty({ description: 'Proof of address document URL' })
  @Column({ type: 'varchar', length: 500, nullable: true })
  proofOfAddressUrl: string;

  @ApiProperty({ description: 'IDV provider response (JSON)' })
  @Column({ type: 'jsonb', nullable: true })
  idvProviderResponse: any;

  @ApiProperty({ description: 'AML risk level', enum: AmlRiskLevel })
  @Column({ type: 'enum', enum: AmlRiskLevel, default: AmlRiskLevel.LOW })
  amlRiskLevel: AmlRiskLevel;

  @ApiProperty({ description: 'KYC verification status', enum: KycStatus })
  @Column({ type: 'enum', enum: KycStatus, default: KycStatus.PENDING })
  status: KycStatus;

  @ApiProperty({ description: 'Is verified' })
  @Column({ type: 'boolean', default: false })
  verified: boolean;

  @ApiProperty({ description: 'Verification timestamp' })
  @Column({ type: 'timestamp', nullable: true })
  verifiedAt: Date;

  @ApiProperty({ description: 'Liveness check passed' })
  @Column({ type: 'boolean', default: false })
  livenessCheckPassed: boolean;

  @ApiProperty({ description: 'Document match score (0-100)' })
  @Column({ type: 'integer', nullable: true })
  documentMatchScore: number;

  @ApiProperty({ description: 'Risk factors (JSON array)' })
  @Column({ type: 'jsonb', nullable: true })
  riskFactors: string[];

  @ApiProperty({ description: 'Enhanced due diligence required' })
  @Column({ type: 'boolean', default: false })
  enhancedDueDiligenceRequired: boolean;

  @ApiProperty({ description: 'Source of funds declaration' })
  @Column({ type: 'text', nullable: true })
  sourceOfFundsDeclaration: string;

  @ApiProperty({ description: 'Compliance officer notes' })
  @Column({ type: 'text', nullable: true })
  complianceNotes: string;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn()
  updatedAt: Date;

  // Relationships
  @OneToOne(() => Client, (client) => client.kycVerification)
  @JoinColumn({ name: 'clientId' })
  client: Client;
}






