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
exports.CreateClientDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const client_entity_1 = require("../../database/entities/client.entity");
class CreateClientDto {
}
exports.CreateClientDto = CreateClientDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client type', enum: client_entity_1.ClientType, example: client_entity_1.ClientType.INDIVIDUAL }),
    (0, class_validator_1.IsEnum)(client_entity_1.ClientType),
    __metadata("design:type", String)
], CreateClientDto.prototype, "clientType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Primary client email', example: 'john@example.com' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreateClientDto.prototype, "primaryEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Secondary client email (for joint clients)', required: false, example: 'jane@example.com' }),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateClientDto.prototype, "secondaryEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'CRM ID for existing clients', required: false, example: 'crm_12345' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateClientDto.prototype, "crmId", void 0);
//# sourceMappingURL=create-client.dto.js.map