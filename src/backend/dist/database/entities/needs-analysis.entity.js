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
exports.NeedsAnalysis = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const client_entity_1 = require("./client.entity");
let NeedsAnalysis = class NeedsAnalysis {
};
exports.NeedsAnalysis = NeedsAnalysis;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique analysis ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], NeedsAnalysis.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], NeedsAnalysis.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Life cover gap in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], NeedsAnalysis.prototype, "lifeCoverGap", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Income protection gap in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], NeedsAnalysis.prototype, "incomeProtectionGap", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Retirement shortfall in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], NeedsAnalysis.prototype, "retirementShortfall", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total assets value in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], NeedsAnalysis.prototype, "totalAssets", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total liabilities value in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], NeedsAnalysis.prototype, "totalLiabilities", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Net worth in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], NeedsAnalysis.prototype, "netWorth", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total annual income in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], NeedsAnalysis.prototype, "totalAnnualIncome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total annual expenses in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], NeedsAnalysis.prototype, "totalAnnualExpenses", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Disposable income in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], NeedsAnalysis.prototype, "disposableIncome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Emergency fund adequacy (months)' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2 }),
    __metadata("design:type", Number)
], NeedsAnalysis.prototype, "emergencyFundAdequacy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Analysis assumptions (JSON)' }),
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], NeedsAnalysis.prototype, "assumptions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Recommendations (JSON array)' }),
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Array)
], NeedsAnalysis.prototype, "recommendations", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Risk score (1-10)' }),
    (0, typeorm_1.Column)({ type: 'integer' }),
    __metadata("design:type", Number)
], NeedsAnalysis.prototype, "riskScore", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Analysis version' }),
    (0, typeorm_1.Column)({ type: 'integer', default: 1 }),
    __metadata("design:type", Number)
], NeedsAnalysis.prototype, "version", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Generation timestamp' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], NeedsAnalysis.prototype, "generatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last update timestamp' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], NeedsAnalysis.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => client_entity_1.Client, (client) => client.needsAnalyses),
    (0, typeorm_1.JoinColumn)({ name: 'clientId' }),
    __metadata("design:type", client_entity_1.Client)
], NeedsAnalysis.prototype, "client", void 0);
exports.NeedsAnalysis = NeedsAnalysis = __decorate([
    (0, typeorm_1.Entity)('needs_analysis')
], NeedsAnalysis);
//# sourceMappingURL=needs-analysis.entity.js.map