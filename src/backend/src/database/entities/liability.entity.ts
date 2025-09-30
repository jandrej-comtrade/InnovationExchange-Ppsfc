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

export enum LiabilityType {
  MORTGAGE = 'Mortgage',
  PERSONAL_LOAN = 'Personal Loan',
  CREDIT_CARD = 'Credit Card',
  CAR_LOAN = 'Car Loan',
  STUDENT_LOAN = 'Student Loan',
  BUSINESS_LOAN = 'Business Loan',
  OTHER = 'Other',
}

export enum LiabilityOwnership {
  SOLE = 'Sole',
  JOINT = 'Joint',
  SHARED = 'Shared',
}

@Entity('liabilities')
export class Liability {
  @ApiProperty({ description: 'Unique liability ID' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Client ID' })
  @Column({ type: 'uuid' })
  clientId: string;

  @ApiProperty({ description: 'Liability type', enum: LiabilityType })
  @Column({ type: 'enum', enum: LiabilityType })
  type: LiabilityType;

  @ApiProperty({ description: 'Liability description' })
  @Column({ type: 'varchar', length: 255 })
  description: string;

  @ApiProperty({ description: 'Outstanding balance in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  outstandingBalance: number;

  @ApiProperty({ description: 'Original amount in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  originalAmount: number;

  @ApiProperty({ description: 'Liability ownership', enum: LiabilityOwnership })
  @Column({ type: 'enum', enum: LiabilityOwnership, default: LiabilityOwnership.SOLE })
  ownership: LiabilityOwnership;

  @ApiProperty({ description: 'Interest rate (%)' })
  @Column({ type: 'decimal', precision: 5, scale: 2 })
  interestRate: number;

  @ApiProperty({ description: 'Monthly payment in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  monthlyPayment: number;

  @ApiProperty({ description: 'Lender name' })
  @Column({ type: 'varchar', length: 255 })
  lender: string;

  @ApiProperty({ description: 'Account number', required: false })
  @Column({ type: 'varchar', length: 50, nullable: true })
  accountNumber: string;

  @ApiProperty({ description: 'Start date' })
  @Column({ type: 'date' })
  startDate: Date;

  @ApiProperty({ description: 'End date', required: false })
  @Column({ type: 'date', nullable: true })
  endDate: Date;

  @ApiProperty({ description: 'Is secured against property' })
  @Column({ type: 'boolean', default: false })
  isSecured: boolean;

  @ApiProperty({ description: 'Property address (if secured)', required: false })
  @Column({ type: 'varchar', length: 255, nullable: true })
  securedPropertyAddress: string;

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
  @ManyToOne(() => Client, (client) => client.liabilities)
  @JoinColumn({ name: 'clientId' })
  client: Client;
}






