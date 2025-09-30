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

export enum GoalType {
  RETIREMENT = 'Retirement',
  EDUCATION = 'Education',
  PROPERTY = 'Property',
  EMERGENCY_FUND = 'Emergency Fund',
  DEBT_REDUCTION = 'Debt Reduction',
  INVESTMENT = 'Investment',
  OTHER = 'Other',
}

export enum GoalPriority {
  HIGH = 'High',
  MEDIUM = 'Medium',
  LOW = 'Low',
}

@Entity('goals')
export class Goal {
  @ApiProperty({ description: 'Unique goal ID' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Client ID' })
  @Column({ type: 'uuid' })
  clientId: string;

  @ApiProperty({ description: 'Goal type', enum: GoalType })
  @Column({ type: 'enum', enum: GoalType })
  type: GoalType;

  @ApiProperty({ description: 'Goal description' })
  @Column({ type: 'varchar', length: 500 })
  description: string;

  @ApiProperty({ description: 'Target amount in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  targetAmount: number;

  @ApiProperty({ description: 'Current amount saved in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  currentAmount: number;

  @ApiProperty({ description: 'Target date' })
  @Column({ type: 'date' })
  targetDate: Date;

  @ApiProperty({ description: 'Goal priority', enum: GoalPriority })
  @Column({ type: 'enum', enum: GoalPriority, default: GoalPriority.MEDIUM })
  priority: GoalPriority;

  @ApiProperty({ description: 'Monthly contribution in euros' })
  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  monthlyContribution: number;

  @ApiProperty({ description: 'Is goal achieved' })
  @Column({ type: 'boolean', default: false })
  isAchieved: boolean;

  @ApiProperty({ description: 'Achievement date' })
  @Column({ type: 'date', nullable: true })
  achievedAt: Date;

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
  @ManyToOne(() => Client, (client) => client.goals)
  @JoinColumn({ name: 'clientId' })
  client: Client;
}






