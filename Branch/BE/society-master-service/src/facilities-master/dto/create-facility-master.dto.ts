import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class CreateFacilityMasterDto {
  @ApiProperty({ example: '1' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  facilityCode: string;

  @ApiProperty({ example: 'Gymnasium' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  facilityName: string;

  @ApiPropertyOptional({ example: 'Indoor gym facility' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  maintenanceRequired?: boolean;

  @ApiPropertyOptional({ example: 'https://cdn.app/icons/gym.svg' })
  @IsOptional()
  @IsString()
  iconUrl?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  displayOrder?: number;

  @ApiPropertyOptional({ example: { open_time: '6AM', close_time: '10PM' } })
  @IsOptional()
  metadata?: any;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
