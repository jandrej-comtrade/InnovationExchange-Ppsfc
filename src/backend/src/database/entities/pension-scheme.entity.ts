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

export enum PensionType {
  DEFINED_CONTRIBUTION = 'Defined Contribution',
  DEFINED_BENEFIT = 'Defined Benefit',
  PERSONAL_PENSION = 'Personal Pension',
  PRSA = 'PRSA',
  AVC = 'AVC',
  OTHER = 'Other',
}

export enum PensionStatus {
  ACTIVE = 'Active',
  DEFERRED = 'Deferred',
  PAID_UP = 'Paid Up',
  TRANSFERRED = 'Transferred',
  MATURED = 'Matured',
}

@Entity('pension_schemes')
export class PensionScheme {
  @ApiProperty({ description: 'Unique pension scheme ID' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Client ID' })
  @Column({ type: 'uuid' })
  clientId: string;

  @ApiProperty({ description: 'Pension type', enum: PensionType })
  @Column({ type: 'enum', enum: PensionType })
  type: PensionType;

  @ApiProperty({ description: 'Pension status', enum: PensionStatus })
  @Column({ type: 'enum', enum: PensionStatus, default: PensionStatus.ACTIVE })
  status: PensionStatus;

  @ApiProperty({ description: 'Scheme name' })
  @Column({ type: 'varchar', length: 255 })
  schemeName: string;

  @ApiProperty({ description: 'Provider name' })
  @Column({ type: 'varchar', length: 255 })
  provider: string;

  @ApiProperty({ description: 'Policy number' })
  @Column({ type: 'varchar', length: 100 })
  policyNumber: string;

  @ApiProperty({ description: 'Current value in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  currentValue: number;

  @ApiProperty({ description: 'Annual contribution in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  annualContribution: number;

  @ApiProperty({ description: 'Monthly contribution in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  monthlyContribution: number;

  @ApiProperty({ description: 'Employer contribution in euros', required: false })
  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  employerContribution: number;

  @ApiProperty({ description: 'Employee contribution in euros', required: false })
  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  employeeContribution: number;

  @ApiProperty({ description: 'Start date' })
  @Column({ type: 'date' })
  startDate: Date;

  @ApiProperty({ description: 'Retirement age' })
  @Column({ type: 'integer' })
  retirementAge: number;

  @ApiProperty({ description: 'Is scheme transferable' })
  @Column({ type: 'boolean', default: true })
  isTransferable: boolean;

  @ApiProperty({ description: 'Is scheme portable' })
  @Column({ type: 'boolean', default: true })
  isPortable: boolean;

  @ApiProperty({ description: 'Guaranteed benefits in euros', required: false })
  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  guaranteedBenefits: number;

  @ApiProperty({ description: 'Projected benefits in euros', required: false })
  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  projectedBenefits: number;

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
  @ManyToOne(() => Client, (client) => client.pensionSchemes)
  @JoinColumn({ name: 'clientId' })
  client: Client;
}






