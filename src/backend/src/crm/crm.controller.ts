import { Controller, Post, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CrmService } from './crm.service';

@ApiTags('CRM')
@Controller('crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Post(':clientId/sync')
  @ApiOperation({ summary: 'Sync client to BIS CRM' })
  @ApiResponse({ status: 200, description: 'Client synced successfully' })
  async syncToBis(@Param('clientId') clientId: string) {
    return this.crmService.syncToBis(clientId);
  }
}





