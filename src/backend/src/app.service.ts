import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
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
}






