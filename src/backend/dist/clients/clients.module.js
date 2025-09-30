"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const clients_controller_1 = require("./clients.controller");
const clients_service_1 = require("./clients.service");
const client_entity_1 = require("../database/entities/client.entity");
const client_profile_entity_1 = require("../database/entities/client-profile.entity");
const kyc_verification_entity_1 = require("../database/entities/kyc-verification.entity");
const document_upload_entity_1 = require("../database/entities/document-upload.entity");
const needs_analysis_entity_1 = require("../database/entities/needs-analysis.entity");
const goal_entity_1 = require("../database/entities/goal.entity");
const employment_entity_1 = require("../database/entities/employment.entity");
const income_entity_1 = require("../database/entities/income.entity");
const asset_entity_1 = require("../database/entities/asset.entity");
const liability_entity_1 = require("../database/entities/liability.entity");
const protection_policy_entity_1 = require("../database/entities/protection-policy.entity");
const pension_scheme_entity_1 = require("../database/entities/pension-scheme.entity");
let ClientsModule = class ClientsModule {
};
exports.ClientsModule = ClientsModule;
exports.ClientsModule = ClientsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                client_entity_1.Client,
                client_profile_entity_1.ClientProfile,
                kyc_verification_entity_1.KycVerification,
                document_upload_entity_1.DocumentUpload,
                needs_analysis_entity_1.NeedsAnalysis,
                goal_entity_1.Goal,
                employment_entity_1.Employment,
                income_entity_1.Income,
                asset_entity_1.Asset,
                liability_entity_1.Liability,
                protection_policy_entity_1.ProtectionPolicy,
                pension_scheme_entity_1.PensionScheme,
            ]),
        ],
        controllers: [clients_controller_1.ClientsController],
        providers: [clients_service_1.ClientsService],
        exports: [clients_service_1.ClientsService],
    })
], ClientsModule);
//# sourceMappingURL=clients.module.js.map