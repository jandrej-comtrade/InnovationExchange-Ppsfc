import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsString, IsEmail, IsDateString, IsBoolean, IsOptional } from 'class-validator';
import { ClientRole, TaxResidency, HealthStatus } from '../../database/entities/client-profile.entity';

export class CreateClientProfileDto {
  @ApiProperty({ description: 'Client role', enum: ClientRole, example: ClientRole.PRIMARY })
  @IsEnum(ClientRole)
  role: ClientRole;

  @ApiProperty({ description: 'First name', example: 'John' })
  @IsString()
  firstName: string;

  @ApiProperty({ description: 'Surname', example: 'Doe' })
  @IsString()
  surname: string;

  @ApiProperty({ description: 'Date of birth', example: '1990-01-01' })
  @IsDateString()
  dateOfBirth: string;

  @ApiProperty({ description: 'PPS Number', example: '1234567A' })
  @IsString()
  ppsNumber: string;

  @ApiProperty({ description: 'Email address', example: 'john@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Mobile phone number', example: '+353871234567' })
  @IsString()
  mobile: string;

  @ApiProperty({ description: 'Address line 1', example: '123 Main Street' })
  @IsString()
  addressLine1: string;

  @ApiProperty({ description: 'Address line 2', required: false, example: 'Apartment 4B' })
  @IsString()
  @IsOptional()
  addressLine2?: string;

  @ApiProperty({ description: 'City', example: 'Dublin' })
  @IsString()
  city: string;

  @ApiProperty({ description: 'County', example: 'Dublin' })
  @IsString()
  county: string;

  @ApiProperty({ description: 'Eircode', example: 'D01 A1B2' })
  @IsString()
  eircode: string;

  @ApiProperty({ description: 'Country', example: 'Ireland' })
  @IsString()
  @IsOptional()
  country?: string;

  @ApiProperty({ description: 'Tax residency', enum: TaxResidency, example: TaxResidency.IRELAND })
  @IsEnum(TaxResidency)
  @IsOptional()
  taxResidency?: TaxResidency;

  @ApiProperty({ description: 'Is smoker', example: false })
  @IsBoolean()
  @IsOptional()
  isSmoker?: boolean;

  @ApiProperty({ description: 'Health status', enum: HealthStatus, example: HealthStatus.GOOD })
  @IsEnum(HealthStatus)
  @IsOptional()
  healthStatus?: HealthStatus;

  @ApiProperty({ description: 'Health conditions details', required: false })
  @IsString()
  @IsOptional()
  healthConditions?: string;
}






