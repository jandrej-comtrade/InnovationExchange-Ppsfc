import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

export enum AuditAction {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  VIEW = 'VIEW',
  LOGIN = 'LOGIN',
  LOGOUT = 'LOGOUT',
  UPLOAD = 'UPLOAD',
  DOWNLOAD = 'DOWNLOAD',
  SIGN = 'SIGN',
  VERIFY = 'VERIFY',
  REJECT = 'REJECT',
  APPROVE = 'APPROVE',
}

export enum AuditEntity {
  CLIENT = 'CLIENT',
  CLIENT_PROFILE = 'CLIENT_PROFILE',
  KYC_VERIFICATION = 'KYC_VERIFICATION',
  DOCUMENT_UPLOAD = 'DOCUMENT_UPLOAD',
  NEEDS_ANALYSIS = 'NEEDS_ANALYSIS',
  GOAL = 'GOAL',
  EMPLOYMENT = 'EMPLOYMENT',
  INCOME = 'INCOME',
  ASSET = 'ASSET',
  LIABILITY = 'LIABILITY',
  PROTECTION_POLICY = 'PROTECTION_POLICY',
  PENSION_SCHEME = 'PENSION_SCHEME',
  USER = 'USER',
  SYSTEM = 'SYSTEM',
}

@Entity('audit_logs')
@Index(['entityType', 'entityId'])
@Index(['userId'])
@Index(['action'])
@Index(['createdAt'])
export class AuditLog {
  @ApiProperty({ description: 'Unique audit log ID' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'User ID who performed the action' })
  @Column({ type: 'varchar', length: 255 })
  userId: string;

  @ApiProperty({ description: 'User role' })
  @Column({ type: 'varchar', length: 100 })
  userRole: string;

  @ApiProperty({ description: 'Action performed', enum: AuditAction })
  @Column({ type: 'enum', enum: AuditAction })
  action: AuditAction;

  @ApiProperty({ description: 'Entity type', enum: AuditEntity })
  @Column({ type: 'enum', enum: AuditEntity })
  entityType: AuditEntity;

  @ApiProperty({ description: 'Entity ID' })
  @Column({ type: 'varchar', length: 255 })
  entityId: string;

  @ApiProperty({ description: 'Field name that was changed', required: false })
  @Column({ type: 'varchar', length: 255, nullable: true })
  fieldName: string;

  @ApiProperty({ description: 'Old value', required: false })
  @Column({ type: 'text', nullable: true })
  oldValue: string;

  @ApiProperty({ description: 'New value', required: false })
  @Column({ type: 'text', nullable: true })
  newValue: string;

  @ApiProperty({ description: 'IP address' })
  @Column({ type: 'varchar', length: 45 })
  ipAddress: string;

  @ApiProperty({ description: 'User agent' })
  @Column({ type: 'text' })
  userAgent: string;

  @ApiProperty({ description: 'Session ID' })
  @Column({ type: 'varchar', length: 255, nullable: true })
  sessionId: string;

  @ApiProperty({ description: 'Additional context (JSON)' })
  @Column({ type: 'jsonb', nullable: true })
  context: any;

  @ApiProperty({ description: 'Is successful' })
  @Column({ type: 'boolean', default: true })
  isSuccessful: boolean;

  @ApiProperty({ description: 'Error message', required: false })
  @Column({ type: 'text', nullable: true })
  errorMessage: string;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn()
  createdAt: Date;
}






