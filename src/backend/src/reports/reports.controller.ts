import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ReportsService } from './reports.service';

@ApiTags('Reports')
@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get(':clientId')
  @ApiOperation({ summary: 'Generate report for client' })
  @ApiResponse({ status: 200, description: 'Report generated successfully' })
  async generateReport(@Param('clientId') clientId: string) {
    return this.reportsService.generateReport(clientId);
  }
}





