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
exports.Liability = exports.LiabilityOwnership = exports.LiabilityType = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const client_entity_1 = require("./client.entity");
var LiabilityType;
(function (LiabilityType) {
    LiabilityType["MORTGAGE"] = "Mortgage";
    LiabilityType["PERSONAL_LOAN"] = "Personal Loan";
    LiabilityType["CREDIT_CARD"] = "Credit Card";
    LiabilityType["CAR_LOAN"] = "Car Loan";
    LiabilityType["STUDENT_LOAN"] = "Student Loan";
    LiabilityType["BUSINESS_LOAN"] = "Business Loan";
    LiabilityType["OTHER"] = "Other";
})(LiabilityType || (exports.LiabilityType = LiabilityType = {}));
var LiabilityOwnership;
(function (LiabilityOwnership) {
    LiabilityOwnership["SOLE"] = "Sole";
    LiabilityOwnership["JOINT"] = "Joint";
    LiabilityOwnership["SHARED"] = "Shared";
})(LiabilityOwnership || (exports.LiabilityOwnership = LiabilityOwnership = {}));
let Liability = class Liability {
};
exports.Liability = Liability;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique liability ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Liability.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], Liability.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Liability type', enum: LiabilityType }),
    (0, typeorm_1.Column)({ type: 'enum', enum: LiabilityType }),
    __metadata("design:type", String)
], Liability.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Liability description' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], Liability.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Outstanding balance in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], Liability.prototype, "outstandingBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Original amount in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], Liability.prototype, "originalAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Liability ownership', enum: LiabilityOwnership }),
    (0, typeorm_1.Column)({ type: 'enum', enum: LiabilityOwnership, default: LiabilityOwnership.SOLE }),
    __metadata("design:type", String)
], Liability.prototype, "ownership", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Interest rate (%)' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2 }),
    __metadata("design:type", Number)
], Liability.prototype, "interestRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Monthly payment in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], Liability.prototype, "monthlyPayment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Lender name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], Liability.prototype, "lender", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account number', required: false }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], Liability.prototype, "accountNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], Liability.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date', required: false }),
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], Liability.prototype, "endDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is secured against property' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Liability.prototype, "isSecured", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Property address (if secured)', required: false }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], Liability.prototype, "securedPropertyAddress", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Notes' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Liability.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Creation timestamp' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Liability.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last update timestamp' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Liability.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => client_entity_1.Client, (client) => client.liabilities),
    (0, typeorm_1.JoinColumn)({ name: 'clientId' }),
    __metadata("design:type", client_entity_1.Client)
], Liability.prototype, "client", void 0);
exports.Liability = Liability = __decorate([
    (0, typeorm_1.Entity)('liabilities')
], Liability);
//# sourceMappingURL=liability.entity.js.map