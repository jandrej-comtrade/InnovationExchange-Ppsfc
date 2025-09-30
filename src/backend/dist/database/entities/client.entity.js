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
exports.Client = exports.ClientStatus = exports.ClientType = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const client_profile_entity_1 = require("./client-profile.entity");
const kyc_verification_entity_1 = require("./kyc-verification.entity");
const document_upload_entity_1 = require("./document-upload.entity");
const needs_analysis_entity_1 = require("./needs-analysis.entity");
const goal_entity_1 = require("./goal.entity");
const employment_entity_1 = require("./employment.entity");
const income_entity_1 = require("./income.entity");
const asset_entity_1 = require("./asset.entity");
const liability_entity_1 = require("./liability.entity");
const protection_policy_entity_1 = require("./protection-policy.entity");
const pension_scheme_entity_1 = require("./pension-scheme.entity");
var ClientType;
(function (ClientType) {
    ClientType["INDIVIDUAL"] = "Individual";
    ClientType["JOINT"] = "Joint";
})(ClientType || (exports.ClientType = ClientType = {}));
var ClientStatus;
(function (ClientStatus) {
    ClientStatus["DRAFT"] = "Draft";
    ClientStatus["IN_PROGRESS"] = "InProgress";
    ClientStatus["AWAITING_SIGNATURE"] = "AwaitingSignature";
    ClientStatus["COMPLETED"] = "Completed";
    ClientStatus["EXPIRED"] = "Expired";
})(ClientStatus || (exports.ClientStatus = ClientStatus = {}));
let Client = class Client {
};
exports.Client = Client;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique client session ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Client.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'BIS CRM external ID' }),
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true, name: 'crm_id' }),
    __metadata("design:type", String)
], Client.prototype, "crmId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client type (Individual or Joint)', enum: ClientType }),
    (0, typeorm_1.Column)({ type: 'enum', enum: ClientType, name: 'client_type' }),
    __metadata("design:type", String)
], Client.prototype, "clientType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client status', enum: ClientStatus }),
    (0, typeorm_1.Column)({ type: 'enum', enum: ClientStatus, default: ClientStatus.DRAFT }),
    __metadata("design:type", String)
], Client.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Primary client email' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, name: 'primary_email' }),
    __metadata("design:type", String)
], Client.prototype, "primaryEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Secondary client email (for joint clients)', required: false }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true, name: 'secondary_email' }),
    __metadata("design:type", String)
], Client.prototype, "secondaryEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Session token for client access' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true, name: 'session_token' }),
    __metadata("design:type", String)
], Client.prototype, "sessionToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Session expiry timestamp' }),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true, name: 'session_expiry' }),
    __metadata("design:type", Date)
], Client.prototype, "sessionExpiry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last activity timestamp' }),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true, name: 'last_activity' }),
    __metadata("design:type", Date)
], Client.prototype, "lastActivity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Advisor who created the session' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, name: 'created_by' }),
    __metadata("design:type", String)
], Client.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Creation timestamp' }),
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Client.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last update timestamp' }),
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Client.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => client_profile_entity_1.ClientProfile, (profile) => profile.client),
    __metadata("design:type", Array)
], Client.prototype, "profiles", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => kyc_verification_entity_1.KycVerification, (kyc) => kyc.client),
    __metadata("design:type", kyc_verification_entity_1.KycVerification)
], Client.prototype, "kycVerification", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => document_upload_entity_1.DocumentUpload, (document) => document.client),
    __metadata("design:type", Array)
], Client.prototype, "documents", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => needs_analysis_entity_1.NeedsAnalysis, (analysis) => analysis.client),
    __metadata("design:type", Array)
], Client.prototype, "needsAnalyses", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => goal_entity_1.Goal, (goal) => goal.client),
    __metadata("design:type", Array)
], Client.prototype, "goals", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => employment_entity_1.Employment, (employment) => employment.client),
    __metadata("design:type", Array)
], Client.prototype, "employments", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => income_entity_1.Income, (income) => income.client),
    __metadata("design:type", Array)
], Client.prototype, "incomes", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => asset_entity_1.Asset, (asset) => asset.client),
    __metadata("design:type", Array)
], Client.prototype, "assets", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => liability_entity_1.Liability, (liability) => liability.client),
    __metadata("design:type", Array)
], Client.prototype, "liabilities", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => protection_policy_entity_1.ProtectionPolicy, (policy) => policy.client),
    __metadata("design:type", Array)
], Client.prototype, "protectionPolicies", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => pension_scheme_entity_1.PensionScheme, (pension) => pension.client),
    __metadata("design:type", Array)
], Client.prototype, "pensionSchemes", void 0);
exports.Client = Client = __decorate([
    (0, typeorm_1.Entity)('clients')
], Client);
//# sourceMappingURL=client.entity.js.map