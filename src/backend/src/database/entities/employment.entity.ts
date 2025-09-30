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

export enum EmploymentType {
  EMPLOYED = 'Employed',
  SELF_EMPLOYED = 'Self-Employed',
  UNEMPLOYED = 'Unemployed',
  RETIRED = 'Retired',
  STUDENT = 'Student',
  HOMEMAKER = 'Homemaker',
  OTHER = 'Other',
}

export enum EmploymentStatus {
  FULL_TIME = 'Full-time',
  PART_TIME = 'Part-time',
  CONTRACT = 'Contract',
  TEMPORARY = 'Temporary',
  CASUAL = 'Casual',
}

@Entity('employment')
export class Employment {
  @ApiProperty({ description: 'Unique employment ID' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Client ID' })
  @Column({ type: 'uuid' })
  clientId: string;

  @ApiProperty({ description: 'Employment type', enum: EmploymentType })
  @Column({ type: 'enum', enum: EmploymentType })
  type: EmploymentType;

  @ApiProperty({ description: 'Employment status', enum: EmploymentStatus })
  @Column({ type: 'enum', enum: EmploymentStatus })
  status: EmploymentStatus;

  @ApiProperty({ description: 'Job title' })
  @Column({ type: 'varchar', length: 255 })
  jobTitle: string;

  @ApiProperty({ description: 'Company name' })
  @Column({ type: 'varchar', length: 255 })
  companyName: string;

  @ApiProperty({ description: 'Business name (for self-employed)', required: false })
  @Column({ type: 'varchar', length: 255, nullable: true })
  businessName: string;

  @ApiProperty({ description: 'Industry sector' })
  @Column({ type: 'varchar', length: 255 })
  industry: string;

  @ApiProperty({ description: 'Annual salary in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  annualSalary: number;

  @ApiProperty({ description: 'Start date' })
  @Column({ type: 'date' })
  startDate: Date;

  @ApiProperty({ description: 'End date', required: false })
  @Column({ type: 'date', nullable: true })
  endDate: Date;

  @ApiProperty({ description: 'Is current employment' })
  @Column({ type: 'boolean', default: true })
  isCurrent: boolean;

  @ApiProperty({ description: 'Pension scheme name', required: false })
  @Column({ type: 'varchar', length: 255, nullable: true })
  pensionSchemeName: string;

  @ApiProperty({ description: 'Death in service benefit in euros', required: false })
  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  deathInServiceBenefit: number;

  @ApiProperty({ description: 'Income protection benefit in euros', required: false })
  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  incomeProtectionBenefit: number;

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
  @ManyToOne(() => Client, (client) => client.employments)
  @JoinColumn({ name: 'clientId' })
  client: Client;
}






