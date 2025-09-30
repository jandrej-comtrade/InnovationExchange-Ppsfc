import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AnalysisService } from './analysis.service';

@ApiTags('Analysis')
@Controller('analysis')
export class AnalysisController {
  constructor(private readonly analysisService: AnalysisService) {}

  @Get()
  @ApiOperation({ summary: 'Get all needs analyses' })
  @ApiResponse({ status: 200, description: 'Needs analyses retrieved successfully' })
  async findAll() {
    return this.analysisService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get needs analysis by ID' })
  @ApiResponse({ status: 200, description: 'Needs analysis retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Needs analysis not found' })
  async findOne(@Param('id') id: string) {
    return this.analysisService.findOne(id);
  }
}





