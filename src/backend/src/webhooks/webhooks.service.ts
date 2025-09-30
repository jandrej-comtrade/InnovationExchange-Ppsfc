import { Injectable } from '@nestjs/common';

@Injectable()
export class WebhooksService {
  async handleOnfidoWebhook(payload: any): Promise<string> {
    // Mock implementation
    return `Onfido webhook processed: ${payload.type}`;
  }

  async handleDocuSignWebhook(payload: any): Promise<string> {
    // Mock implementation
    return `DocuSign webhook processed: ${payload.event}`;
  }
}





