import { IsNotEmpty, IsString, IsOptional, IsBoolean, IsNumber, IsObject } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSocietyLevelDto {

  @ApiProperty({
    description: 'Unique level code for the society level',
    example: 'STATE_LEVEL',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  levelCode: string;

  @ApiProperty({
    description: 'Society level name',
    example: 'State Level Society',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  levelName: string;

  @ApiPropertyOptional({
    description: 'Description of the society level',
    example: 'Applicable for societies operating at state level',
    nullable: true,
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    description: 'Rule definition stored as JSON',
    example: { maxMembers: 100, approvalRequired: true },
    nullable: true,
    type: Object,
  })
  @IsOptional()
  @IsObject()
  ruleDefinition?: Record<string, any>;

  @ApiPropertyOptional({
    description: 'Display order for UI sorting',
    example: 1,
    default: 0,
  })
  @IsOptional()
  @IsNumber()
  displayOrder?: number;

  // @ApiPropertyOptional({
  //   description: 'Whether the society level is active',
  //   example: true,
  //   default: true,
  // })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  // @ApiPropertyOptional({
  //   description: 'User who created the society level',
  //   example: '550e8400-e29b-41d4-a716-446655440000',
  //   nullable: true,
  // })
  @IsOptional()
  @IsString()
  createdBy?: string;
}
