"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentUpload = exports.DocumentStatus = exports.DocumentType = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const client_entity_1 = require("./client.entity");
var DocumentType;
(function (DocumentType) {
    DocumentType["ID_DOCUMENT"] = "ID";
    DocumentType["PROOF_OF_ADDRESS"] = "ProofOfAddress";
    DocumentType["LIFE_POLICY"] = "LifePolicy";
    DocumentType["ILLNESS_POLICY"] = "IllnessPolicy";
    DocumentType["PENSION_STATEMENT"] = "PensionStatement";
    DocumentType["INVESTMENT_SCHEDULE"] = "InvestmentSchedule";
    DocumentType["OTHER"] = "Other";
})(DocumentType || (exports.DocumentType = DocumentType = {}));
var DocumentStatus;
(function (DocumentStatus) {
    DocumentStatus["UPLOADED"] = "Uploaded";
    DocumentStatus["PROCESSING"] = "Processing";
    DocumentStatus["COMPLETED"] = "Completed";
    DocumentStatus["FAILED"] = "Failed";
    DocumentStatus["REQUIRES_REVIEW"] = "RequiresReview";
})(DocumentStatus || (exports.DocumentStatus = DocumentStatus = {}));
let DocumentUpload = class DocumentUpload {
};
exports.DocumentUpload = DocumentUpload;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique document ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], DocumentUpload.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], DocumentUpload.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'File URL in S3' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 500 }),
    __metadata("design:type", String)
], DocumentUpload.prototype, "fileUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Original filename' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], DocumentUpload.prototype, "originalFilename", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'File size in bytes' }),
    (0, typeorm_1.Column)({ type: 'bigint' }),
    __metadata("design:type", Number)
], DocumentUpload.prototype, "fileSize", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'MIME type' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], DocumentUpload.prototype, "mimeType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Document type', enum: DocumentType }),
    (0, typeorm_1.Column)({ type: 'enum', enum: DocumentType }),
    __metadata("design:type", String)
], DocumentUpload.prototype, "documentType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Document status', enum: DocumentStatus }),
    (0, typeorm_1.Column)({ type: 'enum', enum: DocumentStatus, default: DocumentStatus.UPLOADED }),
    __metadata("design:type", String)
], DocumentUpload.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'OCR extracted data (JSON)' }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], DocumentUpload.prototype, "ocrExtractedData", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'OCR confidence score (0-100)' }),
    (0, typeorm_1.Column)({ type: 'integer', nullable: true }),
    __metadata("design:type", Number)
], DocumentUpload.prototype, "ocrConfidenceScore", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'OCR processing version' }),
    (0, typeorm_1.Column)({ type: 'integer', default: 1 }),
    __metadata("design:type", Number)
], DocumentUpload.prototype, "ocrVersion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is OCR verified by admin' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], DocumentUpload.prototype, "ocrVerified", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Admin who verified OCR' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], DocumentUpload.prototype, "verifiedBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'OCR verification timestamp' }),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], DocumentUpload.prototype, "verifiedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Admin notes for OCR corrections' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], DocumentUpload.prototype, "adminNotes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Processing error message' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], DocumentUpload.prototype, "errorMessage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Processing retry count' }),
    (0, typeorm_1.Column)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], DocumentUpload.prototype, "retryCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Creation timestamp' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], DocumentUpload.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last update timestamp' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], DocumentUpload.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => client_entity_1.Client, (client) => client.documents),
    (0, typeorm_1.JoinColumn)({ name: 'clientId' }),
    __metadata("design:type", client_entity_1.Client)
], DocumentUpload.prototype, "client", void 0);
exports.DocumentUpload = DocumentUpload = __decorate([
    (0, typeorm_1.Entity)('document_uploads')
], DocumentUpload);
//# sourceMappingURL=document-upload.entity.js.map