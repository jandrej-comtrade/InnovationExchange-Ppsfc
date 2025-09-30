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
exports.KycVerification = exports.KycStatus = exports.AmlRiskLevel = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const client_entity_1 = require("./client.entity");
var AmlRiskLevel;
(function (AmlRiskLevel) {
    AmlRiskLevel["LOW"] = "Low";
    AmlRiskLevel["MEDIUM"] = "Medium";
    AmlRiskLevel["HIGH"] = "High";
})(AmlRiskLevel || (exports.AmlRiskLevel = AmlRiskLevel = {}));
var KycStatus;
(function (KycStatus) {
    KycStatus["PENDING"] = "Pending";
    KycStatus["VERIFIED"] = "Verified";
    KycStatus["FAILED"] = "Failed";
    KycStatus["ESCALATED"] = "Escalated";
})(KycStatus || (exports.KycStatus = KycStatus = {}));
let KycVerification = class KycVerification {
};
exports.KycVerification = KycVerification;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID (primary key)' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], KycVerification.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID document URL' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", String)
], KycVerification.prototype, "idDocumentUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Proof of address document URL' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", String)
], KycVerification.prototype, "proofOfAddressUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'IDV provider response (JSON)' }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], KycVerification.prototype, "idvProviderResponse", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'AML risk level', enum: AmlRiskLevel }),
    (0, typeorm_1.Column)({ type: 'enum', enum: AmlRiskLevel, default: AmlRiskLevel.LOW }),
    __metadata("design:type", String)
], KycVerification.prototype, "amlRiskLevel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'KYC verification status', enum: KycStatus }),
    (0, typeorm_1.Column)({ type: 'enum', enum: KycStatus, default: KycStatus.PENDING }),
    __metadata("design:type", String)
], KycVerification.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is verified' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], KycVerification.prototype, "verified", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Verification timestamp' }),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], KycVerification.prototype, "verifiedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Liveness check passed' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], KycVerification.prototype, "livenessCheckPassed", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Document match score (0-100)' }),
    (0, typeorm_1.Column)({ type: 'integer', nullable: true }),
    __metadata("design:type", Number)
], KycVerification.prototype, "documentMatchScore", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Risk factors (JSON array)' }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Array)
], KycVerification.prototype, "riskFactors", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Enhanced due diligence required' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], KycVerification.prototype, "enhancedDueDiligenceRequired", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Source of funds declaration' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], KycVerification.prototype, "sourceOfFundsDeclaration", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Compliance officer notes' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], KycVerification.prototype, "complianceNotes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Creation timestamp' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], KycVerification.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last update timestamp' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], KycVerification.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => client_entity_1.Client, (client) => client.kycVerification),
    (0, typeorm_1.JoinColumn)({ name: 'clientId' }),
    __metadata("design:type", client_entity_1.Client)
], KycVerification.prototype, "client", void 0);
exports.KycVerification = KycVerification = __decorate([
    (0, typeorm_1.Entity)('kyc_verifications')
], KycVerification);
//# sourceMappingURL=kyc-verification.entity.js.map