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
exports.Employment = exports.EmploymentStatus = exports.EmploymentType = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const client_entity_1 = require("./client.entity");
var EmploymentType;
(function (EmploymentType) {
    EmploymentType["EMPLOYED"] = "Employed";
    EmploymentType["SELF_EMPLOYED"] = "Self-Employed";
    EmploymentType["UNEMPLOYED"] = "Unemployed";
    EmploymentType["RETIRED"] = "Retired";
    EmploymentType["STUDENT"] = "Student";
    EmploymentType["HOMEMAKER"] = "Homemaker";
    EmploymentType["OTHER"] = "Other";
})(EmploymentType || (exports.EmploymentType = EmploymentType = {}));
var EmploymentStatus;
(function (EmploymentStatus) {
    EmploymentStatus["FULL_TIME"] = "Full-time";
    EmploymentStatus["PART_TIME"] = "Part-time";
    EmploymentStatus["CONTRACT"] = "Contract";
    EmploymentStatus["TEMPORARY"] = "Temporary";
    EmploymentStatus["CASUAL"] = "Casual";
})(EmploymentStatus || (exports.EmploymentStatus = EmploymentStatus = {}));
let Employment = class Employment {
};
exports.Employment = Employment;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique employment ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Employment.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], Employment.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Employment type', enum: EmploymentType }),
    (0, typeorm_1.Column)({ type: 'enum', enum: EmploymentType }),
    __metadata("design:type", String)
], Employment.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Employment status', enum: EmploymentStatus }),
    (0, typeorm_1.Column)({ type: 'enum', enum: EmploymentStatus }),
    __metadata("design:type", String)
], Employment.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Job title' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], Employment.prototype, "jobTitle", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Company name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], Employment.prototype, "companyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Business name (for self-employed)', required: false }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], Employment.prototype, "businessName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Industry sector' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], Employment.prototype, "industry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Annual salary in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], Employment.prototype, "annualSalary", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], Employment.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date', required: false }),
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], Employment.prototype, "endDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is current employment' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Employment.prototype, "isCurrent", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Pension scheme name', required: false }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], Employment.prototype, "pensionSchemeName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Death in service benefit in euros', required: false }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Employment.prototype, "deathInServiceBenefit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Income protection benefit in euros', required: false }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Employment.prototype, "incomeProtectionBenefit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Notes' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Employment.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Creation timestamp' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Employment.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last update timestamp' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Employment.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => client_entity_1.Client, (client) => client.employments),
    (0, typeorm_1.JoinColumn)({ name: 'clientId' }),
    __metadata("design:type", client_entity_1.Client)
], Employment.prototype, "client", void 0);
exports.Employment = Employment = __decorate([
    (0, typeorm_1.Entity)('employment')
], Employment);
//# sourceMappingURL=employment.entity.js.map