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

export enum ClientRole {
  PRIMARY = 'Primary',
  SECONDARY = 'Secondary',
}

export enum TaxResidency {
  IRELAND = 'Ireland',
  OTHER = 'Other',
}

export enum HealthStatus {
  EXCELLENT = 'Excellent',
  GOOD = 'Good',
  FAIR = 'Fair',
  POOR = 'Poor',
  PRE_EXISTING = 'Pre-existing conditions',
}

@Entity('client_profiles')
export class ClientProfile {
  @ApiProperty({ description: 'Unique profile ID' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Client ID' })
  @Column({ type: 'uuid', name: 'client_id' })
  clientId: string;

  @ApiProperty({ description: 'Client role (Primary or Secondary)', enum: ClientRole })
  @Column({ type: 'enum', enum: ClientRole })
  role: ClientRole;

  @ApiProperty({ description: 'First name' })
  @Column({ type: 'varchar', length: 100 })
  firstName: string;

  @ApiProperty({ description: 'Surname' })
  @Column({ type: 'varchar', length: 100 })
  surname: string;

  @ApiProperty({ description: 'Date of birth' })
  @Column({ type: 'date' })
  dateOfBirth: Date;

  @ApiProperty({ description: 'PPS Number (encrypted)' })
  @Column({ type: 'varchar', length: 20 })
  ppsNumber: string;

  @ApiProperty({ description: 'Email address' })
  @Column({ type: 'varchar', length: 255 })
  email: string;

  @ApiProperty({ description: 'Mobile phone number' })
  @Column({ type: 'varchar', length: 20 })
  mobile: string;

  @ApiProperty({ description: 'Address line 1' })
  @Column({ type: 'varchar', length: 255 })
  addressLine1: string;

  @ApiProperty({ description: 'Address line 2', required: false })
  @Column({ type: 'varchar', length: 255, nullable: true })
  addressLine2: string;

  @ApiProperty({ description: 'City' })
  @Column({ type: 'varchar', length: 100 })
  city: string;

  @ApiProperty({ description: 'County' })
  @Column({ type: 'varchar', length: 100 })
  county: string;

  @ApiProperty({ description: 'Eircode' })
  @Column({ type: 'varchar', length: 10 })
  eircode: string;

  @ApiProperty({ description: 'Country' })
  @Column({ type: 'varchar', length: 100, default: 'Ireland' })
  country: string;

  @ApiProperty({ description: 'Tax residency', enum: TaxResidency })
  @Column({ type: 'enum', enum: TaxResidency, default: TaxResidency.IRELAND })
  taxResidency: TaxResidency;

  @ApiProperty({ description: 'Is smoker' })
  @Column({ type: 'boolean', default: false })
  isSmoker: boolean;

  @ApiProperty({ description: 'Health status', enum: HealthStatus })
  @Column({ type: 'enum', enum: HealthStatus, default: HealthStatus.GOOD })
  healthStatus: HealthStatus;

  @ApiProperty({ description: 'Health conditions details', required: false })
  @Column({ type: 'text', nullable: true })
  healthConditions: string;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn()
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => Client, (client) => client.profiles)
  @JoinColumn({ name: 'client_id' })
  client: Client;
}

