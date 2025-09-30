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

export enum AssetType {
  CASH = 'Cash',
  SAVINGS = 'Savings',
  INVESTMENTS = 'Investments',
  PROPERTY = 'Property',
  VEHICLE = 'Vehicle',
  PENSION = 'Pension',
  OTHER = 'Other',
}

export enum AssetOwnership {
  SOLE = 'Sole',
  JOINT = 'Joint',
  SHARED = 'Shared',
}

@Entity('assets')
export class Asset {
  @ApiProperty({ description: 'Unique asset ID' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Client ID' })
  @Column({ type: 'uuid' })
  clientId: string;

  @ApiProperty({ description: 'Asset type', enum: AssetType })
  @Column({ type: 'enum', enum: AssetType })
  type: AssetType;

  @ApiProperty({ description: 'Asset description' })
  @Column({ type: 'varchar', length: 255 })
  description: string;

  @ApiProperty({ description: 'Current value in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  currentValue: number;

  @ApiProperty({ description: 'Original cost in euros', required: false })
  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  originalCost: number;

  @ApiProperty({ description: 'Asset ownership', enum: AssetOwnership })
  @Column({ type: 'enum', enum: AssetOwnership, default: AssetOwnership.SOLE })
  ownership: AssetOwnership;

  @ApiProperty({ description: 'Is liquid asset' })
  @Column({ type: 'boolean', default: false })
  isLiquid: boolean;

  @ApiProperty({ description: 'Annual growth rate (%)', required: false })
  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  annualGrowthRate: number;

  @ApiProperty({ description: 'Institution name', required: false })
  @Column({ type: 'varchar', length: 255, nullable: true })
  institution: string;

  @ApiProperty({ description: 'Account number', required: false })
  @Column({ type: 'varchar', length: 50, nullable: true })
  accountNumber: string;

  @ApiProperty({ description: 'Purchase date', required: false })
  @Column({ type: 'date', nullable: true })
  purchaseDate: Date;

  @ApiProperty({ description: 'Maturity date', required: false })
  @Column({ type: 'date', nullable: true })
  maturityDate: Date;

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
  @ManyToOne(() => Client, (client) => client.assets)
  @JoinColumn({ name: 'clientId' })
  client: Client;
}






