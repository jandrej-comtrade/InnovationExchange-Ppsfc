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

export enum DocumentType {
  ID_DOCUMENT = 'ID',
  PROOF_OF_ADDRESS = 'ProofOfAddress',
  LIFE_POLICY = 'LifePolicy',
  ILLNESS_POLICY = 'IllnessPolicy',
  PENSION_STATEMENT = 'PensionStatement',
  INVESTMENT_SCHEDULE = 'InvestmentSchedule',
  OTHER = 'Other',
}

export enum DocumentStatus {
  UPLOADED = 'Uploaded',
  PROCESSING = 'Processing',
  COMPLETED = 'Completed',
  FAILED = 'Failed',
  REQUIRES_REVIEW = 'RequiresReview',
}

@Entity('document_uploads')
export class DocumentUpload {
  @ApiProperty({ description: 'Unique document ID' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Client ID' })
  @Column({ type: 'uuid' })
  clientId: string;

  @ApiProperty({ description: 'File URL in S3' })
  @Column({ type: 'varchar', length: 500 })
  fileUrl: string;

  @ApiProperty({ description: 'Original filename' })
  @Column({ type: 'varchar', length: 255 })
  originalFilename: string;

  @ApiProperty({ description: 'File size in bytes' })
  @Column({ type: 'bigint' })
  fileSize: number;

  @ApiProperty({ description: 'MIME type' })
  @Column({ type: 'varchar', length: 100 })
  mimeType: string;

  @ApiProperty({ description: 'Document type', enum: DocumentType })
  @Column({ type: 'enum', enum: DocumentType })
  documentType: DocumentType;

  @ApiProperty({ description: 'Document status', enum: DocumentStatus })
  @Column({ type: 'enum', enum: DocumentStatus, default: DocumentStatus.UPLOADED })
  status: DocumentStatus;

  @ApiProperty({ description: 'OCR extracted data (JSON)' })
  @Column({ type: 'jsonb', nullable: true })
  ocrExtractedData: any;

  @ApiProperty({ description: 'OCR confidence score (0-100)' })
  @Column({ type: 'integer', nullable: true })
  ocrConfidenceScore: number;

  @ApiProperty({ description: 'OCR processing version' })
  @Column({ type: 'integer', default: 1 })
  ocrVersion: number;

  @ApiProperty({ description: 'Is OCR verified by admin' })
  @Column({ type: 'boolean', default: false })
  ocrVerified: boolean;

  @ApiProperty({ description: 'Admin who verified OCR' })
  @Column({ type: 'varchar', length: 255, nullable: true })
  verifiedBy: string;

  @ApiProperty({ description: 'OCR verification timestamp' })
  @Column({ type: 'timestamp', nullable: true })
  verifiedAt: Date;

  @ApiProperty({ description: 'Admin notes for OCR corrections' })
  @Column({ type: 'text', nullable: true })
  adminNotes: string;

  @ApiProperty({ description: 'Processing error message' })
  @Column({ type: 'text', nullable: true })
  errorMessage: string;

  @ApiProperty({ description: 'Processing retry count' })
  @Column({ type: 'integer', default: 0 })
  retryCount: number;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn()
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => Client, (client) => client.documents)
  @JoinColumn({ name: 'clientId' })
  client: Client;
}






