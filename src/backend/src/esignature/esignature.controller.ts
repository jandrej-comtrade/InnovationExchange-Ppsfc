import { Controller, Post, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EsignatureService } from './esignature.service';

@ApiTags('E-Signature')
@Controller('esignature')
export class EsignatureController {
  constructor(private readonly esignatureService: EsignatureService) {}

  @Post(':clientId')
  @ApiOperation({ summary: 'Initiate e-signature for client' })
  @ApiResponse({ status: 200, description: 'E-signature initiated successfully' })
  async initiateSignature(@Param('clientId') clientId: string) {
    return this.esignatureService.initiateSignature(clientId);
  }
}





