import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { KycService } from './kyc.service';

@ApiTags('KYC')
@Controller('kyc')
export class KycController {
  constructor(private readonly kycService: KycService) {}

  @Get()
  @ApiOperation({ summary: 'Get all KYC verifications' })
  @ApiResponse({ status: 200, description: 'KYC verifications retrieved successfully' })
  async findAll() {
    return this.kycService.findAll();
  }

  @Get(':clientId')
  @ApiOperation({ summary: 'Get KYC verification by client ID' })
  @ApiResponse({ status: 200, description: 'KYC verification retrieved successfully' })
  @ApiResponse({ status: 404, description: 'KYC verification not found' })
  async findOne(@Param('clientId') clientId: string) {
    return this.kycService.findOne(clientId);
  }
}





