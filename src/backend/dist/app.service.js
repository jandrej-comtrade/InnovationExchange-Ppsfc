"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppService = void 0;
const common_1 = require("@nestjs/common");
let AppService = class AppService {
    getAppInfo() {
        return {
            name: 'PPFS Digital Client Onboarding System',
            version: '1.0.0',
            description: 'Backend API for PPFS Digital Client Onboarding System',
            environment: process.env.NODE_ENV || 'development',
            timestamp: new Date().toISOString(),
            features: [
                'Client Onboarding',
                'Document OCR Processing',
                'KYC/AML Verification',
                'Financial Needs Analysis',
                'E-Signature Workflows',
                'PDF Report Generation',
                'CRM Integration',
                'Audit Logging',
            ],
        };
    }
    getVersion() {
        return {
            version: '1.0.0',
            build: process.env.BUILD_NUMBER || 'local',
            commit: process.env.COMMIT_SHA || 'unknown',
            timestamp: new Date().toISOString(),
        };
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)()
], AppService);
//# sourceMappingURL=app.service.js.map