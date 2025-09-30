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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EsignatureController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const esignature_service_1 = require("./esignature.service");
let EsignatureController = class EsignatureController {
    constructor(esignatureService) {
        this.esignatureService = esignatureService;
    }
    async initiateSignature(clientId) {
        return this.esignatureService.initiateSignature(clientId);
    }
};
exports.EsignatureController = EsignatureController;
__decorate([
    (0, common_1.Post)(':clientId'),
    (0, swagger_1.ApiOperation)({ summary: 'Initiate e-signature for client' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'E-signature initiated successfully' }),
    __param(0, (0, common_1.Param)('clientId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EsignatureController.prototype, "initiateSignature", null);
exports.EsignatureController = EsignatureController = __decorate([
    (0, swagger_1.ApiTags)('E-Signature'),
    (0, common_1.Controller)('esignature'),
    __metadata("design:paramtypes", [esignature_service_1.EsignatureService])
], EsignatureController);
//# sourceMappingURL=esignature.controller.js.map