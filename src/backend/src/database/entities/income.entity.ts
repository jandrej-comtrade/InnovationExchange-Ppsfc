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

export enum IncomeType {
  SALARY = 'Salary',
  BONUS = 'Bonus',
  COMMISSION = 'Commission',
  RENTAL = 'Rental',
  INVESTMENT = 'Investment',
  PENSION = 'Pension',
  BENEFITS = 'Benefits',
  OTHER = 'Other',
}

@Entity('income')
export class Income {
  @ApiProperty({ description: 'Unique income ID' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Client ID' })
  @Column({ type: 'uuid' })
  clientId: string;

  @ApiProperty({ description: 'Income type', enum: IncomeType })
  @Column({ type: 'enum', enum: IncomeType })
  type: IncomeType;

  @ApiProperty({ description: 'Income description' })
  @Column({ type: 'varchar', length: 255 })
  description: string;

  @ApiProperty({ description: 'Annual amount in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  annualAmount: number;

  @ApiProperty({ description: 'Monthly amount in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  monthlyAmount: number;

  @ApiProperty({ description: 'Is income regular' })
  @Column({ type: 'boolean', default: true })
  isRegular: boolean;

  @ApiProperty({ description: 'Cessation on illness' })
  @Column({ type: 'boolean', default: false })
  cessationOnIllness: boolean;

  @ApiProperty({ description: 'Start date' })
  @Column({ type: 'date' })
  startDate: Date;

  @ApiProperty({ description: 'End date', required: false })
  @Column({ type: 'date', nullable: true })
  endDate: Date;

  @ApiProperty({ description: 'Is current income' })
  @Column({ type: 'boolean', default: true })
  isCurrent: boolean;

  @ApiProperty({ description: 'Source of income' })
  @Column({ type: 'varchar', length: 255, nullable: true })
  source: string;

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
  @ManyToOne(() => Client, (client) => client.incomes)
  @JoinColumn({ name: 'clientId' })
  client: Client;
}






