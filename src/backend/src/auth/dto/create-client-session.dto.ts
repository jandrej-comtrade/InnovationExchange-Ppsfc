import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID, IsEmail } from 'class-validator';

export class CreateClientSessionDto {
  @ApiProperty({ description: 'Client ID', example: 'cl_abc123' })
  @IsString()
  @IsUUID()
  clientId: string;

  @ApiProperty({ description: 'Client email address', example: 'client@example.com' })
  @IsEmail()
  email: string;
}






