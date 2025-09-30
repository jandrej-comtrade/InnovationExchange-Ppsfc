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
exports.Asset = exports.AssetOwnership = exports.AssetType = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const client_entity_1 = require("./client.entity");
var AssetType;
(function (AssetType) {
    AssetType["CASH"] = "Cash";
    AssetType["SAVINGS"] = "Savings";
    AssetType["INVESTMENTS"] = "Investments";
    AssetType["PROPERTY"] = "Property";
    AssetType["VEHICLE"] = "Vehicle";
    AssetType["PENSION"] = "Pension";
    AssetType["OTHER"] = "Other";
})(AssetType || (exports.AssetType = AssetType = {}));
var AssetOwnership;
(function (AssetOwnership) {
    AssetOwnership["SOLE"] = "Sole";
    AssetOwnership["JOINT"] = "Joint";
    AssetOwnership["SHARED"] = "Shared";
})(AssetOwnership || (exports.AssetOwnership = AssetOwnership = {}));
let Asset = class Asset {
};
exports.Asset = Asset;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique asset ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Asset.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], Asset.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Asset type', enum: AssetType }),
    (0, typeorm_1.Column)({ type: 'enum', enum: AssetType }),
    __metadata("design:type", String)
], Asset.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Asset description' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], Asset.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Current value in euros' }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], Asset.prototype, "currentValue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Original cost in euros', required: false }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 15, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Asset.prototype, "originalCost", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Asset ownership', enum: AssetOwnership }),
    (0, typeorm_1.Column)({ type: 'enum', enum: AssetOwnership, default: AssetOwnership.SOLE }),
    __metadata("design:type", String)
], Asset.prototype, "ownership", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is liquid asset' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Asset.prototype, "isLiquid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Annual growth rate (%)', required: false }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Asset.prototype, "annualGrowthRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Institution name', required: false }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], Asset.prototype, "institution", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account number', required: false }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], Asset.prototype, "accountNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Purchase date', required: false }),
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], Asset.prototype, "purchaseDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Maturity date', required: false }),
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], Asset.prototype, "maturityDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Notes' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Asset.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Creation timestamp' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Asset.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last update timestamp' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Asset.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => client_entity_1.Client, (client) => client.assets),
    (0, typeorm_1.JoinColumn)({ name: 'clientId' }),
    __metadata("design:type", client_entity_1.Client)
], Asset.prototype, "client", void 0);
exports.Asset = Asset = __decorate([
    (0, typeorm_1.Entity)('assets')
], Asset);
//# sourceMappingURL=asset.entity.js.map