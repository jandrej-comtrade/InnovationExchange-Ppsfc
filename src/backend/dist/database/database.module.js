"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const typeorm_2 = require("typeorm");
const client_entity_1 = require("./entities/client.entity");
const client_profile_entity_1 = require("./entities/client-profile.entity");
const kyc_verification_entity_1 = require("./entities/kyc-verification.entity");
const document_upload_entity_1 = require("./entities/document-upload.entity");
const needs_analysis_entity_1 = require("./entities/needs-analysis.entity");
const goal_entity_1 = require("./entities/goal.entity");
const employment_entity_1 = require("./entities/employment.entity");
const income_entity_1 = require("./entities/income.entity");
const asset_entity_1 = require("./entities/asset.entity");
const liability_entity_1 = require("./entities/liability.entity");
const protection_policy_entity_1 = require("./entities/protection-policy.entity");
const pension_scheme_entity_1 = require("./entities/pension-scheme.entity");
const audit_log_entity_1 = require("./entities/audit-log.entity");
let DatabaseModule = class DatabaseModule {
};
exports.DatabaseModule = DatabaseModule;
exports.DatabaseModule = DatabaseModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => ({
                    type: 'postgres',
                    host: configService.get('DB_HOST', 'postgres'),
                    port: configService.get('DB_PORT', 5432),
                    username: configService.get('DB_USERNAME', 'ppfs_user'),
                    password: configService.get('DB_PASSWORD', 'ppfs_secure_password_2024'),
                    database: configService.get('DB_DATABASE', 'ppfs_onboarding'),
                    entities: [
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
                        audit_log_entity_1.AuditLog,
                    ],
                    synchronize: false,
                    logging: configService.get('NODE_ENV') === 'development',
                    ssl: configService.get('NODE_ENV') === 'production' ? { rejectUnauthorized: false } : false,
                    extra: {
                        max: 20,
                        idleTimeoutMillis: 30000,
                        connectionTimeoutMillis: 2000,
                    },
                }),
                inject: [config_1.ConfigService],
            }),
        ],
        providers: [
            {
                provide: 'DATA_SOURCE',
                useFactory: async (configService) => {
                    const dataSource = new typeorm_2.DataSource({
                        type: 'postgres',
                        host: configService.get('DB_HOST', 'postgres'),
                        port: configService.get('DB_PORT', 5432),
                        username: configService.get('DB_USERNAME', 'ppfs_user'),
                        password: configService.get('DB_PASSWORD', 'ppfs_secure_password_2024'),
                        database: configService.get('DB_DATABASE', 'ppfs_onboarding'),
                        entities: [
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
                            audit_log_entity_1.AuditLog,
                        ],
                        synchronize: false,
                    });
                    return dataSource.initialize();
                },
                inject: [config_1.ConfigService],
            },
        ],
        exports: ['DATA_SOURCE'],
    })
], DatabaseModule);
//# sourceMappingURL=database.module.js.map