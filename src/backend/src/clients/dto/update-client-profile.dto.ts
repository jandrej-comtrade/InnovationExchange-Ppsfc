import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsString, IsEmail, IsDateString, IsBoolean, IsOptional } from 'class-validator';
import { TaxResidency, HealthStatus } from '../../database/entities/client-profile.entity';

export class UpdateClientProfileDto {
  @ApiProperty({ description: 'First name', required: false, example: 'John' })
  @IsString()
  @IsOptional()
  firstName?: string;

  @ApiProperty({ description: 'Surname', required: false, example: 'Doe' })
  @IsString()
  @IsOptional()
  surname?: string;

  @ApiProperty({ description: 'Date of birth', required: false, example: '1990-01-01' })
  @IsDateString()
  @IsOptional()
  dateOfBirth?: string;

  @ApiProperty({ description: 'PPS Number', required: false, example: '1234567A' })
  @IsString()
  @IsOptional()
  ppsNumber?: string;

  @ApiProperty({ description: 'Email address', required: false, example: 'john@example.com' })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiProperty({ description: 'Mobile phone number', required: false, example: '+353871234567' })
  @IsString()
  @IsOptional()
  mobile?: string;

  @ApiProperty({ description: 'Address line 1', required: false, example: '123 Main Street' })
  @IsString()
  @IsOptional()
  addressLine1?: string;

  @ApiProperty({ description: 'Address line 2', required: false, example: 'Apartment 4B' })
  @IsString()
  @IsOptional()
  addressLine2?: string;

  @ApiProperty({ description: 'City', required: false, example: 'Dublin' })
  @IsString()
  @IsOptional()
  city?: string;

  @ApiProperty({ description: 'County', required: false, example: 'Dublin' })
  @IsString()
  @IsOptional()
  county?: string;

  @ApiProperty({ description: 'Eircode', required: false, example: 'D01 A1B2' })
  @IsString()
  @IsOptional()
  eircode?: string;

  @ApiProperty({ description: 'Country', required: false, example: 'Ireland' })
  @IsString()
  @IsOptional()
  country?: string;

  @ApiProperty({ description: 'Tax residency', enum: TaxResidency, required: false, example: TaxResidency.IRELAND })
  @IsEnum(TaxResidency)
  @IsOptional()
  taxResidency?: TaxResidency;

  @ApiProperty({ description: 'Is smoker', required: false, example: false })
  @IsBoolean()
  @IsOptional()
  isSmoker?: boolean;

  @ApiProperty({ description: 'Health status', enum: HealthStatus, required: false, example: HealthStatus.GOOD })
  @IsEnum(HealthStatus)
  @IsOptional()
  healthStatus?: HealthStatus;

  @ApiProperty({ description: 'Health conditions details', required: false })
  @IsString()
  @IsOptional()
  healthConditions?: string;
}






