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
exports.ClientProfile = exports.HealthStatus = exports.TaxResidency = exports.ClientRole = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const client_entity_1 = require("./client.entity");
var ClientRole;
(function (ClientRole) {
    ClientRole["PRIMARY"] = "Primary";
    ClientRole["SECONDARY"] = "Secondary";
})(ClientRole || (exports.ClientRole = ClientRole = {}));
var TaxResidency;
(function (TaxResidency) {
    TaxResidency["IRELAND"] = "Ireland";
    TaxResidency["OTHER"] = "Other";
})(TaxResidency || (exports.TaxResidency = TaxResidency = {}));
var HealthStatus;
(function (HealthStatus) {
    HealthStatus["EXCELLENT"] = "Excellent";
    HealthStatus["GOOD"] = "Good";
    HealthStatus["FAIR"] = "Fair";
    HealthStatus["POOR"] = "Poor";
    HealthStatus["PRE_EXISTING"] = "Pre-existing conditions";
})(HealthStatus || (exports.HealthStatus = HealthStatus = {}));
let ClientProfile = class ClientProfile {
};
exports.ClientProfile = ClientProfile;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique profile ID' }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ClientProfile.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client ID' }),
    (0, typeorm_1.Column)({ type: 'uuid', name: 'client_id' }),
    __metadata("design:type", String)
], ClientProfile.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client role (Primary or Secondary)', enum: ClientRole }),
    (0, typeorm_1.Column)({ type: 'enum', enum: ClientRole }),
    __metadata("design:type", String)
], ClientProfile.prototype, "role", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'First name' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], ClientProfile.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Surname' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], ClientProfile.prototype, "surname", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date of birth' }),
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], ClientProfile.prototype, "dateOfBirth", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'PPS Number (encrypted)' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], ClientProfile.prototype, "ppsNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Email address' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], ClientProfile.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Mobile phone number' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], ClientProfile.prototype, "mobile", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Address line 1' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], ClientProfile.prototype, "addressLine1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Address line 2', required: false }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], ClientProfile.prototype, "addressLine2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'City' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], ClientProfile.prototype, "city", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'County' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], ClientProfile.prototype, "county", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Eircode' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], ClientProfile.prototype, "eircode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Country' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, default: 'Ireland' }),
    __metadata("design:type", String)
], ClientProfile.prototype, "country", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax residency', enum: TaxResidency }),
    (0, typeorm_1.Column)({ type: 'enum', enum: TaxResidency, default: TaxResidency.IRELAND }),
    __metadata("design:type", String)
], ClientProfile.prototype, "taxResidency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is smoker' }),
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ClientProfile.prototype, "isSmoker", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Health status', enum: HealthStatus }),
    (0, typeorm_1.Column)({ type: 'enum', enum: HealthStatus, default: HealthStatus.GOOD }),
    __metadata("design:type", String)
], ClientProfile.prototype, "healthStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Health conditions details', required: false }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], ClientProfile.prototype, "healthConditions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Creation timestamp' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], ClientProfile.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last update timestamp' }),
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], ClientProfile.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => client_entity_1.Client, (client) => client.profiles),
    (0, typeorm_1.JoinColumn)({ name: 'client_id' }),
    __metadata("design:type", client_entity_1.Client)
], ClientProfile.prototype, "client", void 0);
exports.ClientProfile = ClientProfile = __decorate([
    (0, typeorm_1.Entity)('client_profiles')
], ClientProfile);
//# sourceMappingURL=client-profile.entity.js.map