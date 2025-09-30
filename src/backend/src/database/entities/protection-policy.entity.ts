import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Client } from './client.entity';

export enum PolicyType {
  LIFE_INSURANCE = 'Life Insurance',
  ILLNESS_INSURANCE = 'Illness Insurance',
  INCOME_PROTECTION = 'Income Protection',
  CRITICAL_ILLNESS = 'Critical Illness',
  DISABILITY = 'Disability',
  OTHER = 'Other',
}

export enum PolicyStatus {
  ACTIVE = 'Active',
  LAPSED = 'Lapsed',
  SURRENDERED = 'Surrendered',
  MATURED = 'Matured',
  CANCELLED = 'Cancelled',
}

@Entity('protection_policies')
export class ProtectionPolicy {
  @ApiProperty({ description: 'Unique policy ID' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Client ID' })
  @Column({ type: 'uuid' })
  clientId: string;

  @ApiProperty({ description: 'Policy type', enum: PolicyType })
  @Column({ type: 'enum', enum: PolicyType })
  type: PolicyType;

  @ApiProperty({ description: 'Policy status', enum: PolicyStatus })
  @Column({ type: 'enum', enum: PolicyStatus, default: PolicyStatus.ACTIVE })
  status: PolicyStatus;

  @ApiProperty({ description: 'Insurer name' })
  @Column({ type: 'varchar', length: 255 })
  insurer: string;

  @ApiProperty({ description: 'Policy number' })
  @Column({ type: 'varchar', length: 100 })
  policyNumber: string;

  @ApiProperty({ description: 'Sum insured in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  sumInsured: number;

  @ApiProperty({ description: 'Annual premium in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  annualPremium: number;

  @ApiProperty({ description: 'Monthly premium in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  monthlyPremium: number;

  @ApiProperty({ description: 'Policy term in years' })
  @Column({ type: 'integer' })
  term: number;

  @ApiProperty({ description: 'Start date' })
  @Column({ type: 'date' })
  startDate: Date;

  @ApiProperty({ description: 'Maturity date' })
  @Column({ type: 'date' })
  maturityDate: Date;

  @ApiProperty({ description: 'Is policy renewable' })
  @Column({ type: 'boolean', default: true })
  isRenewable: boolean;

  @ApiProperty({ description: 'Is policy convertible' })
  @Column({ type: 'boolean', default: false })
  isConvertible: boolean;

  @ApiProperty({ description: 'Beneficiary name', required: false })
  @Column({ type: 'varchar', length: 255, nullable: true })
  beneficiary: string;

  @ApiProperty({ description: 'Beneficiary relationship', required: false })
  @Column({ type: 'varchar', length: 100, nullable: true })
  beneficiaryRelationship: string;

  @ApiProperty({ description: 'Is policy assigned' })
  @Column({ type: 'boolean', default: false })
  isAssigned: boolean;

  @ApiProperty({ description: 'Assignment details', required: false })
  @Column({ type: 'text', nullable: true })
  assignmentDetails: string;

  @ApiProperty({ description: 'Notes' })
  @Column({ type: 'text', nullable: true })
  notes: string;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn()
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => Client, (client) => client.protectionPolicies)
  @JoinColumn({ name: 'clientId' })
  client: Client;
}






