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
exports.AuditLog = exports.AuditEntity = exports.AuditAction = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
var AuditAction;
(function (AuditAction) {
    AuditAction["CREATE"] = "CREATE";
    AuditAction["UPDATE"] = "UPDATE";
    AuditAction["DELETE"] = "DELETE";
    AuditAction["VIEW"] = "VIEW";
    AuditAction["LOGIN"] = "LOGIN";
    AuditAction["LOGOUT"] = "LOGOUT";
    AuditAction["UPLOAD"] = "UPLOAD";
    AuditAction["DOWNLOAD"] = "DOWNLOAD";
    AuditAction["SIGN"] = "SIGN";
    AuditAction["VERIFY"] = "VERIFY";
    AuditAction["REJECT"] = "REJECT";
    AuditAction["APPROVE"] = "APPROVE";
})(AuditAction || (exports.AuditAction = AuditAction = {}));
var AuditEntity;
(function (AuditEntity) {
    AuditEntity["CLIENT"] = "CLIENT";
    AuditEntity["CLIENT_PROFILE"] = "CLIENT_PROFILE";
    AuditEntity["KYC_VERIFICATION"] = "KYC_VERIFICATION";
    AuditEntity["DOCUMENT_UPLOAD"] = "DOCUMENT_UPLOAD";
    AuditEntity["NEEDS_ANALYSIS"] = "NEEDS_ANALYSIS";
    AuditEntity["GOAL"] = "GOAL";
    AuditEntity["EMPLOYMENT"] = "EMPLOYMENT";
    AuditEntity["INCOME"] = "INCOME";
    AuditEntity["ASSET"] = "ASSET";
    AuditEntity["LIABILITY"] = "LIABILITY";
    AuditEntity["PROTECTION_POLICY"] = "PROTECTION_POLICY";
    AuditEntity["PENSION_SCHEME"] = "PENSION_SCHEME";
    AuditEntity["USER"] = "USER";
    AuditEntity["SYSTEM"] = "SYSTEM";
})(AuditEntity || (exports.AuditEntity = AuditEntity = {}));
let AuditLog = class AuditLog {
};
exports.AuditLog = AuditLog;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique audit log ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], AuditLog.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User ID who performed the action' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], AuditLog.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User role' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], AuditLog.prototype, "userRole", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Action performed', enum: AuditAction }),
    (0, typeorm_1.Column)({ type: 'enum', enum: AuditAction }),
    __metadata("design:type", String)
], AuditLog.prototype, "action", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Entity type', enum: AuditEntity }),
    (0, typeorm_1.Column)({ type: 'enum', enum: AuditEntity }),
    __metadata("design:type", String)
], AuditLog.prototype, "entityType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Entity ID' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], AuditLog.prototype, "entityId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Field name that was changed', required: false }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], AuditLog.prototype, "fieldName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Old value', required: false }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], AuditLog.prototype, "oldValue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'New value', required: false }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], AuditLog.prototype, "newValue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'IP address' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 45 }),
    __metadata("design:type", String)
], AuditLog.prototype, "ipAddress", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User agent' }),
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], AuditLog.prototype, "userAgent", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Session ID' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], AuditLog.prototype, "sessionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Additional context (JSON)' }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], AuditLog.prototype, "context", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is successful' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], AuditLog.prototype, "isSuccessful", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Error message', required: false }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], AuditLog.prototype, "errorMessage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Creation timestamp' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], AuditLog.prototype, "createdAt", void 0);
exports.AuditLog = AuditLog = __decorate([
    (0, typeorm_1.Entity)('audit_logs'),
    (0, typeorm_1.Index)(['entityType', 'entityId']),
    (0, typeorm_1.Index)(['userId']),
    (0, typeorm_1.Index)(['action']),
    (0, typeorm_1.Index)(['createdAt'])
], AuditLog);
//# sourceMappingURL=audit-log.entity.js.map