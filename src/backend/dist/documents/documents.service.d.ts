import { Repository } from 'typeorm';
import { DocumentUpload } from '../database/entities/document-upload.entity';
export declare class DocumentsService {
    private readonly documentRepository;
    constructor(documentRepository: Repository<DocumentUpload>);
    findAll(): Promise<DocumentUpload[]>;
    findOne(id: string): Promise<DocumentUpload>;
}
