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
exports.PensionScheme = exports.PensionStatus = exports.PensionType = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const client_entity_1 = require("./client.entity");
var PensionType;
(function (PensionType) {
    PensionType["DEFINED_CONTRIBUTION"] = "Defined Contribution";
    PensionType["DEFINED_BENEFIT"] = "Defined Benefit";
    PensionType["PERSONAL_PENSION"] = "Personal Pension";
    PensionType["PRSA"] = "PRSA";
    PensionType["AVC"] = "AVC";
    PensionType["OTHER"] = "Other";
})(PensionType || (exports.PensionType = PensionType = {}));
var PensionStatus;
(function (PensionStatus) {
    PensionStatus["ACTIVE"] = "Active";
    PensionStatus["DEFERRED"] = "Deferred";
    PensionStatus["PAID_UP"] = "Paid Up";
    PensionStatus["TRANSFERRED"] = "Transferred";
    PensionStatus["MATURED"] = "Matured";
})(PensionStatus || (exports.PensionStatus = PensionStatus = {}));
let PensionScheme = class PensionScheme {
};
exports.PensionScheme = PensionScheme;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique pension scheme ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], PensionScheme.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], PensionScheme.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Pension type', enum: PensionType }),
    (0, typeorm_1.Column)({ type: 'enum', enum: PensionType }),
    __metadata("design:type", String)
], PensionScheme.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Pension status', enum: PensionStatus }),
    (0, typeorm_1.Column)({ type: 'enum', enum: PensionStatus, default: PensionStatus.ACTIVE }),
    __metadata("design:type", String)
], PensionScheme.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Scheme name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], PensionScheme.prototype, "schemeName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Provider name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], PensionScheme.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Policy number' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], PensionScheme.prototype, "policyNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Current value in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], PensionScheme.prototype, "currentValue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Annual contribution in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], PensionScheme.prototype, "annualContribution", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Monthly contribution in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], PensionScheme.prototype, "monthlyContribution", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Employer contribution in euros', required: false }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], PensionScheme.prototype, "employerContribution", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Employee contribution in euros', required: false }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], PensionScheme.prototype, "employeeContribution", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], PensionScheme.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Retirement age' }),
    (0, typeorm_1.Column)({ type: 'integer' }),
    __metadata("design:type", Number)
], PensionScheme.prototype, "retirementAge", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is scheme transferable' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], PensionScheme.prototype, "isTransferable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is scheme portable' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], PensionScheme.prototype, "isPortable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Guaranteed benefits in euros', required: false }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], PensionScheme.prototype, "guaranteedBenefits", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Projected benefits in euros', required: false }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], PensionScheme.prototype, "projectedBenefits", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Notes' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], PensionScheme.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Creation timestamp' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], PensionScheme.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last update timestamp' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], PensionScheme.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => client_entity_1.Client, (client) => client.pensionSchemes),
    (0, typeorm_1.JoinColumn)({ name: 'clientId' }),
    __metadata("design:type", client_entity_1.Client)
], PensionScheme.prototype, "client", void 0);
exports.PensionScheme = PensionScheme = __decorate([
    (0, typeorm_1.Entity)('pension_schemes')
], PensionScheme);
//# sourceMappingURL=pension-scheme.entity.js.map