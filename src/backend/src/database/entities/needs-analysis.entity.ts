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

@Entity('needs_analysis')
export class NeedsAnalysis {
  @ApiProperty({ description: 'Unique analysis ID' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Client ID' })
  @Column({ type: 'uuid' })
  clientId: string;

  @ApiProperty({ description: 'Life cover gap in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  lifeCoverGap: number;

  @ApiProperty({ description: 'Income protection gap in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  incomeProtectionGap: number;

  @ApiProperty({ description: 'Retirement shortfall in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  retirementShortfall: number;

  @ApiProperty({ description: 'Total assets value in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  totalAssets: number;

  @ApiProperty({ description: 'Total liabilities value in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  totalLiabilities: number;

  @ApiProperty({ description: 'Net worth in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  netWorth: number;

  @ApiProperty({ description: 'Total annual income in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  totalAnnualIncome: number;

  @ApiProperty({ description: 'Total annual expenses in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  totalAnnualExpenses: number;

  @ApiProperty({ description: 'Disposable income in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  disposableIncome: number;

  @ApiProperty({ description: 'Emergency fund adequacy (months)' })
  @Column({ type: 'decimal', precision: 5, scale: 2 })
  emergencyFundAdequacy: number;

  @ApiProperty({ description: 'Analysis assumptions (JSON)' })
  @Column({ type: 'jsonb' })
  assumptions: any;

  @ApiProperty({ description: 'Recommendations (JSON array)' })
  @Column({ type: 'jsonb' })
  recommendations: any[];

  @ApiProperty({ description: 'Risk score (1-10)' })
  @Column({ type: 'integer' })
  riskScore: number;

  @ApiProperty({ description: 'Analysis version' })
  @Column({ type: 'integer', default: 1 })
  version: number;

  @ApiProperty({ description: 'Generation timestamp' })
  @CreateDateColumn()
  generatedAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn()
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => Client, (client) => client.needsAnalyses)
  @JoinColumn({ name: 'clientId' })
  client: Client;
}






