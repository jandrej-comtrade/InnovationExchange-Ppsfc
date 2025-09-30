"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const cache_manager_1 = require("@nestjs/cache-manager");
const throttler_1 = require("@nestjs/throttler");
const database_module_1 = require("./database/database.module");
const auth_module_1 = require("./auth/auth.module");
const clients_module_1 = require("./clients/clients.module");
const documents_module_1 = require("./documents/documents.module");
const kyc_module_1 = require("./kyc/kyc.module");
const analysis_module_1 = require("./analysis/analysis.module");
const reports_module_1 = require("./reports/reports.module");
const esignature_module_1 = require("./esignature/esignature.module");
const crm_module_1 = require("./crm/crm.module");
const webhooks_module_1 = require("./webhooks/webhooks.module");
const audit_module_1 = require("./audit/audit.module");
const app_service_1 = require("./app.service");
const app_controller_1 = require("./app.controller");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: ['.env.local', '.env'],
            }),
            database_module_1.DatabaseModule,
            cache_manager_1.CacheModule.register({
                isGlobal: true,
                store: 'memory',
                ttl: 600,
            }),
            throttler_1.ThrottlerModule.forRoot([
                {
                    ttl: 60000,
                    limit: 100,
                },
            ]),
            auth_module_1.AuthModule,
            clients_module_1.ClientsModule,
            documents_module_1.DocumentsModule,
            kyc_module_1.KycModule,
            analysis_module_1.AnalysisModule,
            reports_module_1.ReportsModule,
            esignature_module_1.EsignatureModule,
            crm_module_1.CrmModule,
            webhooks_module_1.WebhooksModule,
            audit_module_1.AuditModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map