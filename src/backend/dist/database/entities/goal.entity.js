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
exports.Goal = exports.GoalPriority = exports.GoalType = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const client_entity_1 = require("./client.entity");
var GoalType;
(function (GoalType) {
    GoalType["RETIREMENT"] = "Retirement";
    GoalType["EDUCATION"] = "Education";
    GoalType["PROPERTY"] = "Property";
    GoalType["EMERGENCY_FUND"] = "Emergency Fund";
    GoalType["DEBT_REDUCTION"] = "Debt Reduction";
    GoalType["INVESTMENT"] = "Investment";
    GoalType["OTHER"] = "Other";
})(GoalType || (exports.GoalType = GoalType = {}));
var GoalPriority;
(function (GoalPriority) {
    GoalPriority["HIGH"] = "High";
    GoalPriority["MEDIUM"] = "Medium";
    GoalPriority["LOW"] = "Low";
})(GoalPriority || (exports.GoalPriority = GoalPriority = {}));
let Goal = class Goal {
};
exports.Goal = Goal;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique goal ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Goal.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], Goal.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Goal type', enum: GoalType }),
    (0, typeorm_1.Column)({ type: 'enum', enum: GoalType }),
    __metadata("design:type", String)
], Goal.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Goal description' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 500 }),
    __metadata("design:type", String)
], Goal.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Target amount in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], Goal.prototype, "targetAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Current amount saved in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], Goal.prototype, "currentAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Target date' }),
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], Goal.prototype, "targetDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Goal priority', enum: GoalPriority }),
    (0, typeorm_1.Column)({ type: 'enum', enum: GoalPriority, default: GoalPriority.MEDIUM }),
    __metadata("design:type", String)
], Goal.prototype, "priority", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Monthly contribution in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Goal.prototype, "monthlyContribution", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is goal achieved' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Goal.prototype, "isAchieved", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Achievement date' }),
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], Goal.prototype, "achievedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Notes' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Goal.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Creation timestamp' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Goal.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last update timestamp' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Goal.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => client_entity_1.Client, (client) => client.goals),
    (0, typeorm_1.JoinColumn)({ name: 'clientId' }),
    __metadata("design:type", client_entity_1.Client)
], Goal.prototype, "client", void 0);
exports.Goal = Goal = __decorate([
    (0, typeorm_1.Entity)('goals')
], Goal);
//# sourceMappingURL=goal.entity.js.map