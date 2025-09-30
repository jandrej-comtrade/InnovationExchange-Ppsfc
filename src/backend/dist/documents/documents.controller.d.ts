import { DocumentsService } from './documents.service';
export declare class DocumentsController {
    private readonly documentsService;
    constructor(documentsService: DocumentsService);
    findAll(): Promise<import("../database/entities/document-upload.entity").DocumentUpload[]>;
    findOne(id: string): Promise<import("../database/entities/document-upload.entity").DocumentUpload>;
}
