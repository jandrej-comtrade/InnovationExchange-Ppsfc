import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsEmail, IsOptional, IsString } from 'class-validator';
import { ClientStatus } from '../../database/entities/client.entity';

export class UpdateClientDto {
  @ApiProperty({ description: 'Client status', enum: ClientStatus, required: false })
  @IsEnum(ClientStatus)
  @IsOptional()
  status?: ClientStatus;

  @ApiProperty({ description: 'Primary client email', required: false, example: 'john@example.com' })
  @IsEmail()
  @IsOptional()
  primaryEmail?: string;

  @ApiProperty({ description: 'Secondary client email (for joint clients)', required: false, example: 'jane@example.com' })
  @IsEmail()
  @IsOptional()
  secondaryEmail?: string;

  @ApiProperty({ description: 'CRM ID for existing clients', required: false, example: 'crm_12345' })
  @IsString()
  @IsOptional()
  crmId?: string;
}






