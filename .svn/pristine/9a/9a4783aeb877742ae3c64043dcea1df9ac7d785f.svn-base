import { IsString, IsInt, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class BlockDto {
  @ApiProperty({ example: 'A Block' })
  @IsString()
  blockName: string;

  @ApiPropertyOptional({ example: 2 })
  @IsOptional()
  @IsInt()
  numberOfBuildings?: number;

  @ApiProperty({ example: 10 })
  @IsInt()
  numberOfFloors: number;

  @ApiProperty({ example: 200 })
  @IsInt()
  totalFlats: number;

  @ApiPropertyOptional({ example: 80 })
  @IsOptional()
  @IsInt()
  parkingSlots?: number;
}
