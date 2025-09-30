import { Injectable } from '@nestjs/common';

@Injectable()
export class CrmService {
  async syncToBis(clientId: string): Promise<string> {
    // Mock implementation
    return `Synced client ${clientId} to BIS CRM`;
  }
}





