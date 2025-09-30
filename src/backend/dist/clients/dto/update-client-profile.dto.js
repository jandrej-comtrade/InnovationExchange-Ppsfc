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
exports.UpdateClientProfileDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const client_profile_entity_1 = require("../../database/entities/client-profile.entity");
class UpdateClientProfileDto {
}
exports.UpdateClientProfileDto = UpdateClientProfileDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'First name', required: false, example: 'John' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Surname', required: false, example: 'Doe' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "surname", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date of birth', required: false, example: '1990-01-01' }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "dateOfBirth", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'PPS Number', required: false, example: '1234567A' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "ppsNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Email address', required: false, example: 'john@example.com' }),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Mobile phone number', required: false, example: '+353871234567' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "mobile", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Address line 1', required: false, example: '123 Main Street' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "addressLine1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Address line 2', required: false, example: 'Apartment 4B' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "addressLine2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'City', required: false, example: 'Dublin' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "city", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'County', required: false, example: 'Dublin' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "county", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Eircode', required: false, example: 'D01 A1B2' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "eircode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Country', required: false, example: 'Ireland' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "country", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax residency', enum: client_profile_entity_1.TaxResidency, required: false, example: client_profile_entity_1.TaxResidency.IRELAND }),
    (0, class_validator_1.IsEnum)(client_profile_entity_1.TaxResidency),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "taxResidency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is smoker', required: false, example: false }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateClientProfileDto.prototype, "isSmoker", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Health status', enum: client_profile_entity_1.HealthStatus, required: false, example: client_profile_entity_1.HealthStatus.GOOD }),
    (0, class_validator_1.IsEnum)(client_profile_entity_1.HealthStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "healthStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Health conditions details', required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateClientProfileDto.prototype, "healthConditions", void 0);
//# sourceMappingURL=update-client-profile.dto.js.map