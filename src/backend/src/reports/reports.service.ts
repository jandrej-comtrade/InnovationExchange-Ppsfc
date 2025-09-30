import { Injectable } from '@nestjs/common';

@Injectable()
export class ReportsService {
  async generateReport(clientId: string): Promise<string> {
    // Mock implementation
    return `Report for client ${clientId}`;
  }
}





