import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  IsObject,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAmenityDto {

  @ApiProperty({
    description: 'Unique amenity code',
    example: 'GYM',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  amenityCode: string;

  @ApiProperty({
    description: 'Amenity name',
    example: 'Gymnasium',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  amenityName: string;

  @ApiPropertyOptional({
    description: 'Description of the amenity',
    example: 'Fully equipped gym for residents',
    nullable: true,
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    description: 'Icon URL for UI display',
    example: 'https://cdn/icons/gym.svg',
    nullable: true,
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsOptional()
  @IsString()
  iconUrl?: string;

  @ApiPropertyOptional({
    description: 'Whether the amenity is chargeable',
    example: true,
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  isChargeable?: boolean;

  @ApiPropertyOptional({
    description: 'Display order for UI sorting',
    example: 1,
    default: 0,
  })
  @IsOptional()
  @IsInt()
  displayOrder?: number;

  @ApiPropertyOptional({
    description: 'Additional metadata stored as JSON',
    example: { openHours: '6AM-10PM', maxUsers: 20 },
    nullable: true,
    type: Object,
  })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;

  // Usually derived from JWT, kept optional for flexibility
  @ApiPropertyOptional({
    description: 'User who created the amenity',
    example: '550e8400-e29b-41d4-a716-446655440000',
    nullable: true,
  })
  @IsOptional()
  @IsUUID()
  createdBy?: string;
}
