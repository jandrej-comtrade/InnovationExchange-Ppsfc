import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsEmail, IsOptional, IsString } from 'class-validator';
import { ClientType } from '../../database/entities/client.entity';

export class CreateClientDto {
  @ApiProperty({ description: 'Client type', enum: ClientType, example: ClientType.INDIVIDUAL })
  @IsEnum(ClientType)
  clientType: ClientType;

  @ApiProperty({ description: 'Primary client email', example: 'john@example.com' })
  @IsEmail()
  primaryEmail: string;

  @ApiProperty({ description: 'Secondary client email (for joint clients)', required: false, example: 'jane@example.com' })
  @IsEmail()
  @IsOptional()
  secondaryEmail?: string;

  @ApiProperty({ description: 'CRM ID for existing clients', required: false, example: 'crm_12345' })
  @IsString()
  @IsOptional()
  crmId?: string;
}






