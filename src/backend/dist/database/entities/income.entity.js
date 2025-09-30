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
exports.Income = exports.IncomeType = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const client_entity_1 = require("./client.entity");
var IncomeType;
(function (IncomeType) {
    IncomeType["SALARY"] = "Salary";
    IncomeType["BONUS"] = "Bonus";
    IncomeType["COMMISSION"] = "Commission";
    IncomeType["RENTAL"] = "Rental";
    IncomeType["INVESTMENT"] = "Investment";
    IncomeType["PENSION"] = "Pension";
    IncomeType["BENEFITS"] = "Benefits";
    IncomeType["OTHER"] = "Other";
})(IncomeType || (exports.IncomeType = IncomeType = {}));
let Income = class Income {
};
exports.Income = Income;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique income ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Income.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], Income.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Income type', enum: IncomeType }),
    (0, typeorm_1.Column)({ type: 'enum', enum: IncomeType }),
    __metadata("design:type", String)
], Income.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Income description' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], Income.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Annual amount in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], Income.prototype, "annualAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Monthly amount in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], Income.prototype, "monthlyAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is income regular' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Income.prototype, "isRegular", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Cessation on illness' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Income.prototype, "cessationOnIllness", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], Income.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date', required: false }),
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], Income.prototype, "endDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is current income' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Income.prototype, "isCurrent", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Source of income' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], Income.prototype, "source", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Notes' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Income.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Creation timestamp' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Income.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last update timestamp' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Income.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => client_entity_1.Client, (client) => client.incomes),
    (0, typeorm_1.JoinColumn)({ name: 'clientId' }),
    __metadata("design:type", client_entity_1.Client)
], Income.prototype, "client", void 0);
exports.Income = Income = __decorate([
    (0, typeorm_1.Entity)('income')
], Income);
//# sourceMappingURL=income.entity.js.map