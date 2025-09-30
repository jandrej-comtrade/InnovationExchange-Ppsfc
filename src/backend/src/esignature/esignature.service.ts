import { Injectable } from '@nestjs/common';

@Injectable()
export class EsignatureService {
  async initiateSignature(clientId: string): Promise<string> {
    // Mock implementation
    return `Signature initiated for client ${clientId}`;
  }
}





