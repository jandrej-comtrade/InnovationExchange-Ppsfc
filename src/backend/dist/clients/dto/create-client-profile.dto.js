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
exports.CreateClientProfileDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const client_profile_entity_1 = require("../../database/entities/client-profile.entity");
class CreateClientProfileDto {
}
exports.CreateClientProfileDto = CreateClientProfileDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client role', enum: client_profile_entity_1.ClientRole, example: client_profile_entity_1.ClientRole.PRIMARY }),
    (0, class_validator_1.IsEnum)(client_profile_entity_1.ClientRole),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "role", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'First name', example: 'John' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Surname', example: 'Doe' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "surname", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date of birth', example: '1990-01-01' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "dateOfBirth", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'PPS Number', example: '1234567A' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "ppsNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Email address', example: 'john@example.com' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Mobile phone number', example: '+353871234567' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "mobile", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Address line 1', example: '123 Main Street' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "addressLine1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Address line 2', required: false, example: 'Apartment 4B' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "addressLine2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'City', example: 'Dublin' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "city", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'County', example: 'Dublin' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "county", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Eircode', example: 'D01 A1B2' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "eircode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Country', example: 'Ireland' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "country", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax residency', enum: client_profile_entity_1.TaxResidency, example: client_profile_entity_1.TaxResidency.IRELAND }),
    (0, class_validator_1.IsEnum)(client_profile_entity_1.TaxResidency),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "taxResidency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is smoker', example: false }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateClientProfileDto.prototype, "isSmoker", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Health status', enum: client_profile_entity_1.HealthStatus, example: client_profile_entity_1.HealthStatus.GOOD }),
    (0, class_validator_1.IsEnum)(client_profile_entity_1.HealthStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "healthStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Health conditions details', required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateClientProfileDto.prototype, "healthConditions", void 0);
//# sourceMappingURL=create-client-profile.dto.js.map