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
exports.ProtectionPolicy = exports.PolicyStatus = exports.PolicyType = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const client_entity_1 = require("./client.entity");
var PolicyType;
(function (PolicyType) {
    PolicyType["LIFE_INSURANCE"] = "Life Insurance";
    PolicyType["ILLNESS_INSURANCE"] = "Illness Insurance";
    PolicyType["INCOME_PROTECTION"] = "Income Protection";
    PolicyType["CRITICAL_ILLNESS"] = "Critical Illness";
    PolicyType["DISABILITY"] = "Disability";
    PolicyType["OTHER"] = "Other";
})(PolicyType || (exports.PolicyType = PolicyType = {}));
var PolicyStatus;
(function (PolicyStatus) {
    PolicyStatus["ACTIVE"] = "Active";
    PolicyStatus["LAPSED"] = "Lapsed";
    PolicyStatus["SURRENDERED"] = "Surrendered";
    PolicyStatus["MATURED"] = "Matured";
    PolicyStatus["CANCELLED"] = "Cancelled";
})(PolicyStatus || (exports.PolicyStatus = PolicyStatus = {}));
let ProtectionPolicy = class ProtectionPolicy {
};
exports.ProtectionPolicy = ProtectionPolicy;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique policy ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ProtectionPolicy.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], ProtectionPolicy.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Policy type', enum: PolicyType }),
    (0, typeorm_1.Column)({ type: 'enum', enum: PolicyType }),
    __metadata("design:type", String)
], ProtectionPolicy.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Policy status', enum: PolicyStatus }),
    (0, typeorm_1.Column)({ type: 'enum', enum: PolicyStatus, default: PolicyStatus.ACTIVE }),
    __metadata("design:type", String)
], ProtectionPolicy.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Insurer name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], ProtectionPolicy.prototype, "insurer", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Policy number' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], ProtectionPolicy.prototype, "policyNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sum insured in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], ProtectionPolicy.prototype, "sumInsured", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Annual premium in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], ProtectionPolicy.prototype, "annualPremium", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Monthly premium in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], ProtectionPolicy.prototype, "monthlyPremium", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Policy term in years' }),
    (0, typeorm_1.Column)({ type: 'integer' }),
    __metadata("design:type", Number)
], ProtectionPolicy.prototype, "term", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], ProtectionPolicy.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Maturity date' }),
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], ProtectionPolicy.prototype, "maturityDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is policy renewable' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], ProtectionPolicy.prototype, "isRenewable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is policy convertible' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ProtectionPolicy.prototype, "isConvertible", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Beneficiary name', required: false }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], ProtectionPolicy.prototype, "beneficiary", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Beneficiary relationship', required: false }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], ProtectionPolicy.prototype, "beneficiaryRelationship", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is policy assigned' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ProtectionPolicy.prototype, "isAssigned", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Assignment details', required: false }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], ProtectionPolicy.prototype, "assignmentDetails", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Notes' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], ProtectionPolicy.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Creation timestamp' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], ProtectionPolicy.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last update timestamp' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], ProtectionPolicy.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => client_entity_1.Client, (client) => client.protectionPolicies),
    (0, typeorm_1.JoinColumn)({ name: 'clientId' }),
    __metadata("design:type", client_entity_1.Client)
], ProtectionPolicy.prototype, "client", void 0);
exports.ProtectionPolicy = ProtectionPolicy = __decorate([
    (0, typeorm_1.Entity)('protection_policies')
], ProtectionPolicy);
//# sourceMappingURL=protection-policy.entity.js.map