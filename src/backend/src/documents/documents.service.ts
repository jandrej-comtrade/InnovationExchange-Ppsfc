import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DocumentUpload } from '../database/entities/document-upload.entity';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectRepository(DocumentUpload)
    private readonly documentRepository: Repository<DocumentUpload>,
  ) {}

  async findAll(): Promise<DocumentUpload[]> {
    return this.documentRepository.find();
  }

  async findOne(id: string): Promise<DocumentUpload> {
    return this.documentRepository.findOne({ where: { id } });
  }
}





