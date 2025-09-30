import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { WebhooksService } from './webhooks.service';
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('Webhooks')
@Controller('webhooks')
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Public()
  @Post('onfido')
  @ApiOperation({ summary: 'Handle Onfido webhook' })
  @ApiResponse({ status: 200, description: 'Webhook processed successfully' })
  async handleOnfidoWebhook(@Body() payload: any) {
    return this.webhooksService.handleOnfidoWebhook(payload);
  }

  @Public()
  @Post('docusign')
  @ApiOperation({ summary: 'Handle DocuSign webhook' })
  @ApiResponse({ status: 200, description: 'Webhook processed successfully' })
  async handleDocuSignWebhook(@Body() payload: any) {
    return this.webhooksService.handleDocuSignWebhook(payload);
  }
}





